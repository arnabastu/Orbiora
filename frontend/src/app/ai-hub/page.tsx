"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, User, Sparkles, MessageSquare, Lightbulb, Recycle, Zap } from "lucide-react";

const suggestions = [
    { text: "How can I reduce plastic usage?", icon: Recycle },
    { text: "Benefits of composting at home", icon: Lightbulb },
    { text: "What is the circular economy?", icon: Zap },
];

export default function AIHubPage() {
    const [messages, setMessages] = useState([
        { role: "ai", content: "Hello! I'm your Orbiora Assistant. How can I help you today with your sustainability journey?" }
    ]);
    const [input, setInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { role: "user", content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");

        // Simulate AI response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: "ai",
                content: `That's a great question about "${input}". Based on environmental standards, focusing on reduction is the first step towards a sustainable future.`
            }]);
        }, 1000);
    };

    return (
        <div className="h-[calc(100vh-120px)] flex flex-col space-y-4 animate-in fade-in transition-all duration-700">
            <div className="flex flex-col space-y-1">
                <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                    AI Sustainability Hub <Sparkles className="w-6 h-6 text-accent" />
                </h1>
                <p className="text-muted-foreground">Expert insights and advice for a circular lifestyle.</p>
            </div>

            <div className="flex-1 overflow-hidden flex gap-6">
                <Card className="flex-1 glass-card flex flex-col overflow-hidden relative">
                    <div className="absolute top-0 inset-x-0 h-1 blue-gradient" />

                    <CardContent className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide" ref={scrollRef}>
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-[80%] flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${msg.role === "ai" ? "blue-gradient cyan-glow" : "bg-white/10"
                                        }`}>
                                        {msg.role === "ai" ? <Bot className="w-5 h-5 text-white" /> : <User className="w-5 h-5 text-white" />}
                                    </div>
                                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === "ai"
                                            ? "bg-white/5 text-white border border-white/5 rounded-tl-none"
                                            : "bg-primary text-white rounded-tr-none"
                                        }`}>
                                        {msg.content}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>

                    <div className="p-4 border-t border-white/5 bg-black/20">
                        <div className="flex gap-2">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask anything about waste, energy, or sustainability..."
                                className="bg-white/5 border-white/10 text-white h-12"
                            />
                            <Button onClick={handleSend} className="h-12 w-12 blue-gradient rounded-xl flex-shrink-0">
                                <Send className="w-5 h-5 text-white" />
                            </Button>
                        </div>
                    </div>
                </Card>

                <div className="w-80 hidden lg:flex flex-col gap-4">
                    <div className="p-4 glass-card rounded-2xl border border-white/5 space-y-4">
                        <h3 className="font-semibold text-white flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-primary" /> Suggestions
                        </h3>
                        <div className="space-y-2">
                            {suggestions.map((s, i) => (
                                <button
                                    key={i}
                                    onClick={() => setInput(s.text)}
                                    className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all text-xs text-muted-foreground hover:text-white flex items-center gap-3"
                                >
                                    <s.icon className="w-4 h-4 text-primary" />
                                    {s.text}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-4 blue-gradient rounded-2xl cyan-glow space-y-2">
                        <h3 className="font-bold text-white text-sm">Did you know?</h3>
                        <p className="text-xs text-white/90 leading-relaxed">
                            Recycling just one aluminum can saves enough energy to run a TV for three hours. Small actions lead to massive impacts.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
