// import { motion } from 'framer-motion';

// function Item() {
//     // bg-[rgb(162,97,35)]
//     // bg-[rgb(21,58,62)]
//     // bg-[rgb(97,78,78)]
//     // bg-[rgb(73,26,32)]

//     return (
//         <div className="container mx-auto px-4 py-8">
//             <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Are you in need of accomodation?</h1>
//             <span className='grid justify-center text-xl font-bold'>
//                 ...we help you solve your housing need...
//             </span>
//             <div className="grid grid-cols-2 gap-4 w-[60%] justify-self-center h-[600px] border-violet-900 shadow-violet-600 shadow-2xl rounded-[10px] p-4">
//                 <motion.div
//                     className="bg-[#55453A] relative p-4 flex justify-center items-center rounded-[10px] overflow-hidden cursor-pointer"
//                     whileHover="hover"
//                 >
//                     <motion.img
//                         src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958844/pexels-pixabay-276528_yygdyb.jpg"
//                         alt=""
//                         className="w-fit h-fit rounded-[10px] absolute"
//                         variants={{
//                             hover: {
//                                 scale: 0.8,
//                                 x: -120,
//                                 transition: { duration: 1 }
//                             }
//                         }}
//                     />
//                     <motion.span
//                         className="text-white font-bold italic text-[34px] z-40"
//                         variants={{
//                             hover: {
//                                 scale: 1.3,                // increase text by 20%
//                                 transition: { duration: 0.4 }
//                             }
//                         }}
//                     >
//                         Register as a Landlord
//                     </motion.span>
//                 </motion.div>
//                 <motion.div
//                     className="bg-[#A26123] relative p-4 flex justify-center items-center rounded-[10px] overflow-hidden cursor-pointer"
//                     whileHover="hover"
//                 >
//                     <motion.img
//                         src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958840/pexels-fotoaibe-1668860_o3icae.jpg"
//                         alt=""
//                         className="w-fit h-fit rounded-[10px] absolute"
//                         variants={{
//                             hover: {
//                                 scale: 0.8,
//                                 x: -120,
//                                 transition: { duration: 1 }
//                             }
//                         }}
//                     />
//                     <motion.span
//                         className="text-white font-bold italic text-[34px] z-40"
//                         variants={{
//                             hover: {
//                                 scale: 1.3,
//                                 transition: { duration: 0.4 }
//                             }
//                         }}
//                     >
//                         Register as a Tenant
//                     </motion.span>
//                 </motion.div>
//                 <motion.div
//                     className="bg-[#7f860e] relative p-4 flex justify-center items-center rounded-[10px] overflow-hidden cursor-pointer"
//                     whileHover="hover"
//                 >
//                     <motion.img
//                         src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958853/pexels-pixabay-259580_wed2gy.jpg"
//                         alt=""
//                         className="w-fit h-fit rounded-[10px] absolute"
//                         variants={{
//                             hover: {
//                                 scale: 0.8,
//                                 x: -120,
//                                 transition: { duration: 1 }
//                             }
//                         }}
//                     />
//                     <motion.span
//                         className="text-white font-bold italic text-[34px] z-40"
//                         variants={{
//                             hover: {
//                                 scale: 1.3,
//                                 transition: { duration: 0.4 }
//                             }
//                         }}
//                     >
//                         Register as Agent
//                     </motion.span>
//                 </motion.div>
//                 <motion.div
//                     className="bg-[#B9AA9B] relative p-4 flex justify-center items-center rounded-[10px] overflow-hidden cursor-pointer"
//                     whileHover="hover"
//                 >
//                     <motion.img
//                         src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958846/pexels-fotoaibe-1743227_jt2fhe.jpg"
//                         alt=""
//                         className="w-fit h-fit rounded-[10px] absolute"
//                         variants={{
//                             hover: {
//                                 scale: 0.8,
//                                 x: -120,
//                                 transition: { duration: 1 }
//                             }
//                         }}
//                     />
//                     <motion.span
//                         className="text-white font-bold italic text-[34px] z-40"
//                         variants={{
//                             hover: {
//                                 scale: 1.3,
//                                 transition: { duration: 0.4 }
//                             }
//                         }}
//                     >
//                         Register as a Seller
//                     </motion.span>
//                 </motion.div>
//             </div>

//         </div>
//     );
// }

// export default Item;

import { useState } from "react";
import { motion } from "framer-motion";
import RegistrationModal from "./RegistrationModal";

function Item() {
    const [openModal, setOpenModal] = useState(false);
    const [selectedRole, setSelectedRole] = useState("");
    const [selectedColor, setSelectedColor] = useState("")

    const openRegistration = (role, color) => {
        setSelectedRole(role);
        setSelectedColor(color)
        setOpenModal(true);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
                Are you in need of accommodation?
            </h1>

            <span className="grid justify-center text-xl font-bold mb-8">
                ...we help you solve your housing need...
            </span>

            <div className="grid grid-cols-span-1 sm:grid-cols-2 gap-4 w-full sm:w-[60%] justify-self-center h-[800px] sm:h-[600px] border-violet-900 shadow-violet-600 shadow-2xl rounded-[10px] p-4">

                {/* LANDLORD */}
                <motion.div
                    className="bg-[#55453A] relative p-4 flex justify-center items-center rounded-[10px] overflow-hidden cursor-pointer h-[150px] sm:h-[100%]"
                    whileHover="hover"
                    onClick={() => openRegistration("landlord", "#55453A")}
                >
                    <motion.img
                        // src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958844/pexels-pixabay-276528_yygdyb.jpg"
                        src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1765744256/h_kayj1c.jpg"
                        className="w-full sm:w-fit h-full rounded-[10px] absolute"
                        variants={{
                            hover: { scale: 0.8, x: -120, transition: { duration: 1 } }
                        }}
                    />
                    <motion.span
                        className="text-white font-bold italic text-[20px] sm:text-[34px] z-40"
                        variants={{
                            hover: { scale: 1.3, transition: { duration: 0.4 } }
                        }}
                    >
                        Register as a Landlord
                    </motion.span>
                </motion.div>

                {/* TENANT */}
                <motion.div
                    className="bg-[#A26123] relative p-4 flex justify-center items-center rounded-[10px] overflow-hidden cursor-pointer h-[150px] sm:h-[100%]"
                    whileHover="hover"
                    onClick={() => openRegistration("tenant", "#A26123")}
                >
                    <motion.img
                        // src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958840/pexels-fotoaibe-1668860_o3icae.jpg"
                        src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1765744359/image2_t8cxdz.jpg"
                        className="w-full sm:w-fit h-full rounded-[10px] absolute"
                        variants={{
                            hover: { scale: 0.8, x: -120, transition: { duration: 1 } }
                        }}
                    />
                    <motion.span
                        className="text-white font-bold italic text-[20px] sm:text-[34px] z-40"
                        variants={{
                            hover: { scale: 1.3, transition: { duration: 0.4 } }
                        }}
                    >
                        Register as a Tenant
                    </motion.span>
                </motion.div>

                {/* AGENT */}
                <motion.div
                    className="bg-[#7f860e] relative p-4 flex justify-center items-center rounded-[10px] overflow-hidden cursor-pointer h-[150px] sm:h-[100%]"
                    whileHover="hover"
                    onClick={() => openRegistration("agent", "#7f860e")}
                >
                    <motion.img
                        // src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958853/pexels-pixabay-259580_wed2gy.jpg"
                        src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1765744791/b_ztmicr.jpg"
                        className="w-full sm:w-fit h-full rounded-[10px] absolute"
                        variants={{
                            hover: { scale: 0.8, x: -120, transition: { duration: 1 } }
                        }}
                    />
                    <motion.span
                        className="text-white font-bold italic text-[20px] sm:text-[34px] z-40"
                        variants={{
                            hover: { scale: 1.3, transition: { duration: 0.4 } }
                        }}
                    >
                        Register as an Agent
                    </motion.span>
                </motion.div>

                {/* PROPERTY SELLER */}
                <motion.div
                    className="bg-[#B9AA9B] relative p-4 flex justify-center items-center rounded-[10px] overflow-hidden cursor-pointer h-[150px] sm:h-[100%]"
                    whileHover="hover"
                    onClick={() => openRegistration("seller", "#B9AA9B")}
                >
                    <motion.img
                        // src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958846/pexels-fotoaibe-1743227_jt2fhe.jpg"
                        src="https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993303/pexels-abdullah-esmail-356807-27519356_aywkah.jpg"
                        className="w-full sm:w-full h-full rounded-[10px] absolute"
                        variants={{
                            hover: { scale: 0.8, x: -120, transition: { duration: 1 } }
                        }}
                    />
                    <motion.span
                        className="text-white font-bold italic text-[20px] sm:text-[34px] z-40"
                        variants={{
                            hover: { scale: 1.3, transition: { duration: 0.4 } }
                        }}
                    >
                        Register as a Seller
                    </motion.span>
                </motion.div>
            </div>

            {/* MODAL */}
            {openModal && (
                <RegistrationModal
                    role={selectedRole}
                    color={selectedColor}
                    onClose={() => setOpenModal(false)}
                />
            )}
        </div>
    );
}

export default Item;
