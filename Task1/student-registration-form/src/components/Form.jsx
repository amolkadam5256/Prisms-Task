import { useState } from "react";

export default function App() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        gender: "",
        dob: "",
        course: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        parentName: "",
        parentPhone: "",
        qualification: "",
        bloodGroup: "",
        nationality: "",
        category: "",
        maritalStatus: "",
        notes: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Student Registered Successfully!");
        console.log("Student Data:", form);
    };

    const input = "border border-gray-300 p-3  w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition";
    const label = "font-semibold mb-1 block text-gray-700";

    return (
        <div className="max-w-3xl mx-auto p-10 bg-white shadow-xl  my-10 border border-gray-100">
            <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">Student Registration Form</h2>
            <p className="text-center text-gray-600 mb-8">
                Please fill in all required details
            </p>

            <form onSubmit={handleSubmit} className="space-y-10">

                <div>
                    <h3 className="text-xl font-bold mb-4 text-blue-600">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className={label}>Full Name</label>
                            <input className={input} name="name" onChange={handleChange} required />
                        </div>

                        <div>
                            <label className={label}>Email</label>
                            <input className={input} type="email" name="email" onChange={handleChange} required />
                        </div>

                        <div>
                            <label className={label}>Phone</label>
                            <input className={input} type="tel" name="phone" onChange={handleChange} required />
                        </div>

                        <div>
                            <label className={label}>Gender</label>
                            <select className={input} name="gender" onChange={handleChange} required>
                                <option value="">Select</option>
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div>
                            <label className={label}>Date of Birth</label>
                            <input className={input} type="date" name="dob" onChange={handleChange} required />
                        </div>

                        <div>
                            <label className={label}>Course</label>
                            <select className={input} name="course" onChange={handleChange} required>
                                <option value="">Select</option>
                                <option>BBA</option>
                                <option>BCA</option>
                                <option>BSc</option>
                                <option>MBA</option>
                            </select>
                        </div>

                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-4 text-green-600">Address Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div className="md:col-span-2">
                            <label className={label}>Address</label>
                            <input className={input} name="address" onChange={handleChange} />
                        </div>

                        <div>
                            <label className={label}>City</label>
                            <input className={input} name="city" onChange={handleChange} />
                        </div>

                        <div>
                            <label className={label}>State</label>
                            <input className={input} name="state" onChange={handleChange} />
                        </div>

                        <div>
                            <label className={label}>Pincode</label>
                            <input className={input} name="pincode" onChange={handleChange} />
                        </div>

                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-4 text-purple-600">Family & Education</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className={label}>Parent/Guardian Name</label>
                            <input className={input} name="parentName" onChange={handleChange} />
                        </div>

                        <div>
                            <label className={label}>Parent Phone</label>
                            <input className={input} name="parentPhone" onChange={handleChange} />
                        </div>

                        <div>
                            <label className={label}>Qualification</label>
                            <input className={input} name="qualification" onChange={handleChange} />
                        </div>

                        <div>
                            <label className={label}>Blood Group</label>
                            <input className={input} name="bloodGroup" onChange={handleChange} />
                        </div>

                        <div>
                            <label className={label}>Nationality</label>
                            <input className={input} name="nationality" onChange={handleChange} />
                        </div>

                        <div>
                            <label className={label}>Category</label>
                            <select className={input} name="category" onChange={handleChange}>
                                <option value="">Select</option>
                                <option>General</option>
                                <option>OBC</option>
                                <option>SC</option>
                                <option>ST</option>
                            </select>
                        </div>

                        <div>
                            <label className={label}>Marital Status</label>
                            <select className={input} name="maritalStatus" onChange={handleChange}>
                                <option value="">Select</option>
                                <option>Single</option>
                                <option>Married</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div>
                    <label className={label}>Additional Notes</label>
                    <textarea className={`${input} resize-none`} rows="3" name="notes" onChange={handleChange} />
                </div>

                <button className="bg-blue-600 text-white w-full py-3 text-lg font-semibold transition hover:bg-blue-700 shadow-md">
                    Submit Registration
                </button>
            </form>
        </div>
    );
}
