import User from "../model/userModel.js";




export const signupUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const exist = await User.findOne({ email });
        if (exist) {
            return res.json({ message: "User already exists" });
        }

        const user = new User({ name, email, password });
        await user.save();

        res.json({ message: "User created successfully", user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};



export const getSingleUser = async (req, res) => {
    try {
        const { email } = req.query;

        const user = await User.findOne({ email });

        if (!user) {
           return res.json({ message: "User not found" });
        }

        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};