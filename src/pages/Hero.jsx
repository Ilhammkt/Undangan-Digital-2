import { Calendar, Clock, Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react';
import config from '@/config/config';
import { formatEventDate } from '@/lib/formatEventDate';
import { safeBase64 } from '@/lib/base64';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

export default function Hero() {
    const [guestName, setGuestName] = useState('');

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const guestParam = urlParams.get('guest');

        if (guestParam) {
            try {
                const decodedName = safeBase64.decode(guestParam);
                setGuestName(decodedName);
            } catch (error) {
                console.error('Error decoding guest name:', error);
                setGuestName('');
            }
        }
    }, []);

    return (
        <>
            <section id="home" className="min-h-screen flex flex-col items-center justify-center px-2 py-1 sm:py-1 text-center relative overflow-hidden">
                {/* Background foto bagian atas */}
                <div
                    className="absolute top-0 left-0 w-full h-80 sm:h-80 z-0"
                    style={{
                        backgroundImage: "url('/images/bg-hero.jpg')", // ganti dengan nama file foto kamu
                        backgroundSize: "cover",
                        backgroundPosition: "center 55%",
                        backgroundRepeat: "no-repeat",
                    }}
                >
                    {/* Overlay gradien putih */}
                    <div className="w-full h-full"
                        style={{
                            background: "linear-gradient(to top, #fff 0%, rgba(255,255,255,0) 100%)"
                        }}
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6 relative z-10"
                >

                    <div className="pt-72">
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 font-light italic text-base sm:text-lg"
                        >
                            <p className='text-gray-700 font-semibold'>Bismillahirrahmanirrahim</p>
                            <p className='text-sm'>Dengan memohon rahmat dan ridho Allah SWT, kami sekeluarga bermaksud mengundang Bapak/Ibu/Saudara(i) dalam acara resepsi pernikahan putra putri kami.</p>
                        </motion.p>
                        <motion.h2
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="text-2xl sm:text-2xl font-serif bg-clip-text text-transparent pt-8 bg-gradient-to-r from-rose-600 to-pink-600"
                        >
                            Indri Hardi Yanti, A.Md.Keb.
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 font-light text-base sm:text-lg mt-0.5"
                        >
                            <p className='text-sm'>Putri Ke 7 dari Bapak Awik Wijaya & Ibu Waginah</p>
                        </motion.p>
                        <div className="flex items-center justify-center gap-2 pt-1">
                            <div className="h-px w-8 sm:w-12 bg-rose-400/50" />
                            <div className="text-3xl sm:text-4xl font-serif bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-pink-600" >
                                &
                            </div>
                            <div className="h-px w-8 sm:w-12 bg-rose-400/50" />
                        </div>
                        <motion.h2
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="text-2xl sm:text-2xl font-serif bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-pink-600 pt-0.5"
                        >
                            Noby Amukti Suyito, S.Kep.Ns
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 font-light text-base sm:text-lg mt-0.5"
                        >
                            <p className='text-sm'>Putra Ke 2 dari Bapak Jahri Sujito, S.KM (Alm) & Ibu Siti Amila</p>
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 font-light text-base sm:text-lg mt-3"
                        >
                            <p className='text-sm text-rose-400/100'>Yang telah melangsungkan Akad Nikah pada:</p>
                            <p className='text-sm font-normal'>Minggu, 29 Mei 2022 | Di Sangga Buana, Way Seputih</p>
                        </motion.p>

                        <div className="flex items-center justify-center gap-3 pt-12">
                            <div className="h-px w-8 sm:w-12 bg-rose-300/50" />
                            <div className="w-2 h-2 rounded-full bg-rose-200" />
                            <div className="h-px w-8 sm:w-12 bg-rose-300/50" />
                        </div>

                        <motion.h2
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="text-2xl sm:text-2xl font-serif bg-clip-text text-transparent pt-10 bg-gradient-to-r from-rose-600 to-pink-600"
                        >
                            Ayu Andari, S.Pd
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 font-light text-base sm:text-lg mt-0.5"
                        >
                            <p className='text-sm'>Putri Ke 8 dari Bapak Awik Wijaya & Ibu Waginah</p>
                        </motion.p>
                        <div className="flex items-center justify-center gap-2 pt-1">
                            <div className="h-px w-8 sm:w-12 bg-rose-400/50" />
                            <div className="text-3xl sm:text-4xl font-serif bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-pink-600" >
                                &
                            </div>
                            <div className="h-px w-8 sm:w-12 bg-rose-400/50" />
                        </div>
                        <motion.h2
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="text-2xl sm:text-2xl font-serif bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-pink-600 pt-0.5"
                        >
                            Affandi
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 font-light text-base sm:text-lg mt-0.5"
                        >
                            <p className='text-sm'>Putra Pertama dari Bapak Sutrisno & Ibu Suwarti</p>
                        </motion.p>
                    </div>
                </motion.div>

                {/* Slider Foto Pengantin */}
                <div className="w-full max-w-xl mx-auto mt-12 px-2">
                <Swiper
                    modules={[Navigation]}
                    navigation
                    spaceBetween={20}
                    slidesPerView={1}
                    className="rounded-xl overflow-hidden"
                >
                    <SwiperSlide>
                    <img
                        src="/images/bg-wedding.jpg"
                        alt="Pengantin 1"
                        className="w-full h-auto object-cover"
                    />
                    </SwiperSlide>
                    <SwiperSlide>
                    <img
                        src="/images/bg-hero.jpg"
                        alt="Pengantin 2"
                        className="w-full h-auto object-cover"
                    />
                    </SwiperSlide>
                    <SwiperSlide>
                    <img
                        src="/images/image.jpg"
                        alt="Pengantin 3"
                        className="w-full h-auto object-cover"
                    />
                    </SwiperSlide>
                </Swiper>
                </div>
            </section>
        </>
    )
}
