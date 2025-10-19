import validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'
import razorpay from 'razorpay'

// API to register user

const registerUser = async (req, res) => {

    try {
        const {name, email, password} = req.body
        if(!name || !email || !password) {
            return res.json({success: false, message: 'Missing Details SIR'})
        }
        //validating email formate
        if(!validator.isEmail(email)) {
            return res.json({success: false, message: 'Please enter a valid email'})
        }
        //validating strong password
        if(password.length < 8) {
            return res.json({success: false, message: 'Strong password please'})
        }
        //hashing password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        
        const userData = {
            name,
            email,
            password: hashedPassword
        }

        const newUser = new userModel(userData);
        const user = await newUser.save();
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
        res.json({success: true, token})

    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error);
    }
}

//API for login user
const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body
        const user = await userModel.findOne({email});
        if(!user) {
            return res.json({success: false, message: "User does not exist"})
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(isMatch) {
            const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
            res.json({success: true, token})
        } else {
            res.json({success: false, message: "Invalid Credentials"})
        }

    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error);
    }
}

// api to get user profile data
const getProfile = async (req,res) => {
    try {
        const userId = req.userId;
        const userData = await userModel.findById(userId).select('-password');
        res.json({success: true, userData});
    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error);
    }
}

// api to update user profile
const updateProfile = async (req, res) => {
    try {
        const {name, phone, address, dob, gender} = req.body;
        const userId = req.userId;
        const imageFile = req.file
        if(!name || !phone || ! dob || !gender) {
            return res.json({success: false, message: "Data Missing"});
        }
        await userModel.findByIdAndUpdate(userId, {name, phone, address: JSON.parse(address), gender, dob})
        if(imageFile) {
            //upload image to cloudnary
            const imageUpload = await cloudinary.uploader.upload(imageFile.path, {resource_type: 'image'})
            const imageUrl = imageUpload.secure_url;
            await userModel.findByIdAndUpdate(userId, {image: imageUrl});
        }
        res.json({success: true, message: "Profile Updated"})

    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error);
    }
}

//checking slot avalabiility for appointment
const bookAppointment = async (req, res) => {
    try {
        const userId = req.userId;
        const {docId, slotDate, slotTime} = req.body;
        const docData = await doctorModel.findById(docId).select('-password');
        if(!docData.available) {
            return res.json({success: false, message: 'Doctor not available'})
        }
        let slots_booked = docData.slots_booked;
        //checking for slot availability
        if(slots_booked[slotDate]) {
            if(slots_booked[slotDate].includes(slotTime)) {
                return res.json({success: false, message: 'Slot not available'});
            } else {
                slots_booked[slotDate].push(slotTime);
            }
        } else {
            slots_booked[slotDate] = [];
            slots_booked[slotDate].push(slotTime);
        }

        const userData = await userModel.findById(userId).select('-password')
        delete docData.slots_booked
        const appointmentData = {
            userData,
            docData,
            userId,
            docId,
            slotDate,
            slotTime,
            date: Date.now(),
            amount: docData.fees
        }
        const newAppointment = new appointmentModel(appointmentData);
        await newAppointment.save();

        //save new slots data to docData
        await doctorModel.findByIdAndUpdate(docId,{slots_booked})
        res.json({success: true, message: 'Appointment Booked'});
    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error);
    }
}

//api to get appointment data for frontend my-appointment page

const listAppointment = async (req, res) => {
    try {
        const userId = req.userId;
        const appointments = (await appointmentModel.find({userId})).reverse();
        res.json({success: true, appointments}) 
    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error);
    }
}

//API to cancel the booked appointment

const cancelAppointment = async (req, res) => {
    try {
        const userId = req.userId;
        const {appointmentId} = req.body;

        //verify appointment user
        const appointmentData = await appointmentModel.findById(appointmentId);
        if(appointmentData.userId !== userId) {
            return res.json({success: false, message: "Unauthorized action"})
        }

        await appointmentModel.findByIdAndUpdate(appointmentId, {cancelled: true})

        //releasing doctor's slot
        const {docId, slotDate, slotTime} = appointmentData;
        const doctorData = await doctorModel.findById(docId);
        let slots_booked = doctorData.slots_booked;
        slots_booked[slotDate] = slots_booked[slotDate].filter((e) => e !== slotTime);
        await doctorModel.findByIdAndUpdate(docId, {slots_booked})

        res.json({success: true, message: "Appointment Cancelled"})

    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error);
    }
}


const razorpayInstance = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_SECRET_KEY
})

// API to make payments of appointment amount
const paymentRazorpay = async (req, res) => {
    try {
        const {appointmentId} = req.body;
        const appointmentData = await appointmentModel.findById(appointmentId);

        if(!appointmentData || appointmentData.cancelled) {
            return res.json({success: false, message: "Appointment Cancelled or Not Found"})
        }

        //creating option for razorpay payment
        const options = {
            amount: appointmentData.amount*100,
            currency: process.env.CURRENCY,
            receipt: appointmentId
        }

        //creation of an order 
        const order = await razorpayInstance.orders.create(options);

        res.json({success: true, order})

    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error);
    }
}

//API to verify razorpay payment

const verifyRazorpay = async (req, res) => {
    try {
        const {razorpay_order_id} = req.body;
        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);
        // console.log(orderInfo);
        if(orderInfo.status === 'paid') {
            await appointmentModel.findByIdAndUpdate(orderInfo.receipt, {payment: true});
            res.json({success: true, message: "Payment Successful"})
        } else {
            res.json({success: false, message: "Payment Failed"})
        }
    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error);
    }
}

export {registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment, paymentRazorpay, verifyRazorpay}