"use client";
import { FiAlertTriangle } from "react-icons/fi";
import { ModeToggle } from "./theme-switcher";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { FaRegBell, FaRegCheckCircle } from "react-icons/fa";
import MyBarChart from "./myChart";
import StepsSection from "./stepSection";

export default function LandingPage() {
    return (
        <div className="
  min-h-screen transition-colors duration-500
  bg-[radial-gradient(circle_at_50%_20%,rgba(79,70,229,0.15),transparent_40%),linear-gradient(to_bottom,#f8fafc,#ffffff)]
  dark:bg-[radial-gradient(circle_at_50%_20%,rgba(79,70,229,0.25),transparent_40%),linear-gradient(to_bottom,#0b1120,#020617)]
">
            <section className="w-full min-h-screen">
                <div className="flex flex-col gap-8 justify-center items-center h-full text-center">
                    <h1 className="text-7xl font-bold">
                        <span className="text-[#0F172A] dark:text-[#DAE2FD]">Monitor All Your</span>
                        <span className="text-[#4F46E5] dark:text-[#C0C1FF]"> Cloud <br /> Infrastructure </span>
                        <span className="text-[#0F172A] dark:text-[#DAE2FD]">in One Place</span>
                    </h1>
                    <p className="dark:text-[#C7C4D7] text-[#475569]">
                        Connect AWS, GCP, and Azure accounts to get real-time insights, cost <br />
                        tracking, and performance analytics with an autonomous monitoring <br />
                        engine.
                    </p>
                    <div className="flex gap-5">
                        <Button onClick={()=>console.log("landing page button clicked")} size="lg">Get Started Free</Button>
                        <Button size="lg" variant="outline" className="dark:text-[#94A3B8] text-[#475569]">View Demo</Button>
                    </div>
                </div>
            </section>
            <div className="px-30">
                <Card className="pt-0">
                    <div className="flex gap-2 px-5 dark:bg-[#060E20]/80 bg-[#F8FAFC] h-15 items-center justify-between">
                        <div className="flex gap-2 items-center">
                            <span className="inline-block bg-[#F87171] dark:bg-[#FFB4AB]/40 h-3 w-3 rounded-full"></span>
                            <span className="inline-block bg-[#FBBF24] dark:bg-[#FFB4AB]/40 h-3 w-3 rounded-full"></span>
                            <span className="inline-block bg-[#34D399] dark:bg-[#FFB4AB]/40 h-3 w-3 rounded-full"></span>
                        </div>
                        <div className="dark:bg-[#131B2E] bg-[#FFFFFF] px-4 py-2 rounded">
                            <span className="dark:text-[#C7C4D7] text-[#64748B] font-mono">cloudpilot.io/dashboard/main</span>
                        </div>
                        <div className="flex gap-3 items-center">
                            <FaRegBell className="text-xs dark:text-[#C7C4D7] text-[#94A3B8]" />
                            <span className="inline-block bg-[#E0E7FF] dark:bg-[#C0C1FF]/40 h-8 w-8 rounded-full"></span>
                        </div>
                    </div>
                    <div className="py-5 px-10 flex w-full h-full gap-5">
                        <div className="flex-1 flex gap-5 flex-col">
                            <div className="flex gap-10">
                                <Card size="sm" className="pe-20 dark:bg-[#222A3D] bg-[#F8FAFC] w-full">
                                    <CardHeader>
                                        <CardTitle className="dark:text-[#C7C4D7]/60 text-[#94A3B8]">AVG UPTIME</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <h1 className="text-3xl font-bold dark:text-[#4AE176] text-[#059669]">99.98%</h1>
                                    </CardContent>
                                </Card>
                                <Card size="sm" className="pe-20 dark:bg-[#222A3D] bg-[#F8FAFC] w-full">
                                    <CardHeader>
                                        <CardTitle className="dark:text-[#C7C4D7]/60 text-[#94A3B8]">ACTIVE NODES</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <h1 className="text-3xl font-bold dark:text-[#DAE2FD] text-[#0F172A]">1,429</h1>
                                    </CardContent>
                                </Card>
                                <Card size="sm" className="pe-20 dark:bg-[#222A3D] bg-[#F8FAFC] w-full">
                                    <CardHeader>
                                        <CardTitle className="dark:text-[#C7C4D7]/60 text-[#94A3B8]">MONTHLY BURN</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <h1 className="text-3xl font-bold dark:text-[#C0C1FF] text-[#4F46E5]">$12,402</h1>
                                    </CardContent>
                                </Card>
                            </div>

                            <MyBarChart />

                        </div>
                        <div className="w-96 min-h-full">
                            <Card className="h-full dark:bg-[#222A3D]/40 bg-[#F8FAFC] px-5 py-5">
                                <h2 className="text-[#0F172A] dark:text-[#DAE2FD] font-semibold">Infrastructure Health</h2>
                                <div className="flex justify-between dark:bg-[#131B2E] bg-[#FFFFFF] px-3 py-2 rounded-lg mt-3">
                                    <div className="flex gap-3 items-center">
                                        <span><FaRegCheckCircle className="w-4 h-4 text-green-500" /></span>
                                        <span className="dark:text-[#DAE2FD]">AWS-Us-East</span>
                                    </div>
                                    <span className="font-mono dark:text-[#4AE176] text-[#059669]">Healthy</span>
                                </div>
                                <div className="flex justify-between dark:bg-[#131B2E] bg-[#FFFFFF] px-3 py-2 rounded-lg mt-3">
                                    <div className="flex gap-3 items-center">
                                        <span><FaRegCheckCircle className="w-4 h-4 text-green-500" /></span>
                                        <span className="dark:text-[#DAE2FD]">GCP-Central</span>
                                    </div>
                                    <span className="font-mono dark:text-[#4AE176] text-[#059669]">Healthy</span>
                                </div>
                                <div className="flex justify-between dark:bg-[#131B2E] bg-[#FFFFFF] px-3 py-2 rounded-lg mt-3">
                                    <div className="flex gap-3 items-center">
                                        <span><FiAlertTriangle className="w-4 h-4 text-green-500" /></span>
                                        <span className="dark:text-[#DAE2FD]">Azure-West</span>
                                    </div>
                                    <span className="font-mono dark:text-[#4AE176] text-[#059669]">Spiking</span>
                                </div>
                            </Card>
                        </div>
                    </div>
                </Card>
                <div>
                    <div className="flex flex-col justify-center items-center mt-5 py-15 bg-[#f8fafc] dark:bg-transparent">
                        <h2 className="text-4xl font-bold dark:text-[#DAE2FD]">How it works</h2>
                        <p className="text-[#475569] dark:text-[#C7C4D7] mt-5">Infrastructure management, simplified into three steps.</p>
                        <StepsSection />
                    </div>
                </div>
            </div>


        </div>
    )
}