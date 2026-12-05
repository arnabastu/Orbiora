"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Camera, QrCode, Upload as UploadIcon, CheckCircle2, AlertCircle } from "lucide-react";

export default function UploadPage() {
    const [step, setStep] = useState(1);
    const [uploading, setUploading] = useState(false);

    const handleNext = () => setStep(step + 1);

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-white">Log Collection</h1>
                <p className="text-muted-foreground">
                    Scan QR and upload waste details to earn eco-points.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-xl font-semibold text-white">
                                Step {step}: {step === 1 ? "Identification" : step === 2 ? "Measurement" : "Review"}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {step === 1 && (
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div
                                        onClick={handleNext}
                                        className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-white/10 rounded-2xl hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group"
                                    >
                                        <QrCode className="w-12 h-12 text-muted-foreground group-hover:text-primary mb-4 transition-colors" />
                                        <span className="font-medium text-white">Scan Bin QR</span>
                                        <p className="text-sm text-muted-foreground text-center mt-2">
                                            Scan the QR code on the Orbiora Bin
                                        </p>
                                    </div>
                                    <div
                                        onClick={handleNext}
                                        className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-white/10 rounded-2xl hover:border-accent/50 hover:bg-accent/5 transition-all cursor-pointer group"
                                    >
                                        <Camera className="w-12 h-12 text-muted-foreground group-hover:text-accent mb-4 transition-colors" />
                                        <span className="font-medium text-white">Camera Check</span>
                                        <p className="text-sm text-muted-foreground text-center mt-2">
                                            Take a photo of the waste items
                                        </p>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Approximate Weight (kg)</label>
                                        <Input
                                            type="number"
                                            placeholder="e.g. 2.5"
                                            className="bg-white/5 border-white/10 text-white h-12 text-lg"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Waste Type</label>
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                            {["Plastic", "Metal", "Paper", "Organic"].map((type) => (
                                                <Button
                                                    key={type}
                                                    variant="outline"
                                                    className="border-white/10 hover:border-primary/50 hover:bg-primary/5 text-muted-foreground hover:text-white"
                                                >
                                                    {type}
                                                </Button>
                                            ))}
                                        </div>
                                    </div>
                                    <Button onClick={handleNext} className="w-full h-12 blue-gradient cyan-glow font-bold mt-4">
                                        Review Submission
                                    </Button>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="space-y-6">
                                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-3">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Bin Location</span>
                                            <span className="text-white font-medium">Sector 4, Block B</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Waste Type</span>
                                            <span className="text-white font-medium">Plastic</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Weight</span>
                                            <span className="text-white font-medium">1.2 kg</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 p-3 bg-accent/10 border border-accent/20 rounded-lg text-accent text-sm">
                                        <AlertCircle className="w-4 h-4" />
                                        Estimated Earnings: 120 Eco-Points
                                    </div>
                                    <Button
                                        onClick={() => {
                                            setUploading(true);
                                            setTimeout(() => {
                                                setUploading(false);
                                                setStep(4);
                                            }, 2000);
                                        }}
                                        disabled={uploading}
                                        className="w-full h-12 blue-gradient cyan-glow font-bold"
                                    >
                                        {uploading ? "Verifying..." : "Confirm & Submit"}
                                    </Button>
                                </div>
                            )}

                            {step === 4 && (
                                <div className="flex flex-col items-center justify-center py-12 space-y-4 text-center">
                                    <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-2">
                                        <CheckCircle2 className="w-10 h-10 text-accent animate-in zoom-in duration-300" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-white">Submission Successful!</h2>
                                    <p className="text-muted-foreground max-w-xs">
                                        Your waste has been logged. Points will be credited once verified by the smart bin.
                                    </p>
                                    <Button onClick={() => setStep(1)} variant="link" className="text-primary hover:text-accent font-medium">
                                        Submit another log
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-lg font-medium text-white underline decoration-primary decoration-2 underline-offset-4">Guidelines</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm text-muted-foreground">
                            <div className="flex gap-3">
                                <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">1</div>
                                <p>Ensure the items are clean and free of excessive food residue.</p>
                            </div>
                            <div className="flex gap-3">
                                <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">2</div>
                                <p>Separate different materials (e.g., plastic from paper).</p>
                            </div>
                            <div className="flex gap-3">
                                <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">3</div>
                                <p>The total weight should not exceed 10kg per batch.</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
