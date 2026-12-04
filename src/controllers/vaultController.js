import {Vault} from "../models/Vault.js";

export const createFeeling = async (req, res) => {
    try {
        const {text, category, decayDays} = req.body;

        if (!text?.trim() || !category) {
            return res.status(400).json({ message: "Text and category are required" });
        }

        const days = Number(decayDays);

        if (![3, 7].includes(days)) {
            return res.status(400).json({ message: "Expiry must be 3 or 7 days" });
        }

        const newFeeling = await Vault.create({
            userId: req.userId,
            text: text.trim(),
            category,
            startDate: new Date(),
            endDate: new Date(Date.now() + days * 24 * 60 * 60 * 1000)
        });

        return res.status(201).json({ message: "Feeling saved successfully", feeling: newFeeling });
    } catch (error) {
        return res.status(500).json({ message: "Failed to save feeling" });
    }
};

export const getFeelings = async (req, res) => {
    try {
        const feelings = await Vault.find({
            userId: req.userId,
            endDate: {$gt: new Date()}
        }).sort({createdAt: -1});

        return res.status(200).json(feelings);
    } catch (error) {
        return res.status(500).json({ message: "Failed to retrieve feelings" });
    }
};

export const deleteFeeling = async (req, res) => {
    try {
        const feeling = await Vault.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!feeling) {
            return res.status(404).json({ message: "Feeling not found" });
        }

        return res.status(200).json({ message: "Feeling deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Failed to delete feeling" });
    }
};