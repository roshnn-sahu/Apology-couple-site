"use client";

import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import Image from "next/image";
import { Steps, type Step } from "@/components/steps";

export default function ApologyValentine() {
  const [showMessage, setShowMessage] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [hearts, setHearts] = useState<
    Array<{ id: number; x: number; y: number }>
  >([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const apologySteps: Step[] = [
    {
      title: "I'm Truly Sorry Anjali",
      content:
        "I want to start by saying I'm truly sorry. I know my actions have caused you pain, and that weighs heavily on my heart. There's no excuse, and I take full responsibility for hurting someone I care about deeply.",
      icon: <Heart className="w-12 h-12 text-primary fill-primary" />,
    },
    {
      title: "You Deserve Better Anjali I Know",
      content:
        "You deserve better. You deserve someone who shows up, who listens, who cherishes every moment with you. I want to be that person. I'm committed to doing the work, to understanding where I fell short, and to becoming the partner you truly deserve.",
      icon: <Sparkles className="w-12 h-12 text-secondary" />,
    },
    {
      title: "My Promise to You",
      content:
        "This Valentine's Day, I'm not just giving you flowers or chocolates. I'm giving you my promise—a promise to be better, to listen more deeply, to appreciate you more genuinely, and to never take your love for granted again.",
      icon: <Heart className="w-12 h-12 text-primary fill-primary" />,
    },
    {
      title: "You Mean Everything For Me",
      content:
        "You matter to me. Deeply. You always have. Your happiness, your feelings, your dreams—they're all important to me. I want to be someone you can truly rely on and trust with your heart.",
      icon: <Heart className="w-12 h-12 text-primary fill-primary" />,
    },
  ];

  const handleNextStep = () => {
    if (currentStep < apologySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepChange = (step: number) => {
    setCurrentStep(step);
  };

  const createHeart = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
    const newHeart = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    };
    setHearts([...hearts, newHeart]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 2000);
  };

  return (
    <div
      onClick={createHeart}
      className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 relative overflow-hidden cursor-pointer"
    >
      {/* Floating hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="fixed pointer-events-none animate-bounce"
          style={{
            left: `${heart.x}px`,
            top: `${heart.y}px`,
            animation: `float 2s ease-out forwards`,
          }}
        >
          <Heart className="w-8 h-8 text-primary fill-primary" />
        </div>
      ))}

      <style>{`
        @keyframes float {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(0, -100px) scale(0.5);
          }
        }
      `}</style>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-2xl w-full">
          {!showMessage ? (
            <div className="text-center space-y-8 animate-fade-in">
              {/* Sad Bear */}
              <div className="flex justify-center mb-4">
                <div
                  className="relative  animate-bounce"
                  style={{ animationDuration: "2.5s" }}
                >
                  <img
                    src="/cute-teddy-bear.png"
                    alt="Sad bear"
                    sizes="(max-width: 640px) 192px, (max-width: 1024px) 256px, 256px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Header */}
              <div className="space-y-4">
                <div className="flex justify-center gap-2 animate-pulse">
                  <Sparkles className="w-6 h-6 text-secondary" />
                  <Heart className="w-8 h-8 text-primary fill-primary" />
                  <Sparkles className="w-6 h-6 text-secondary" />
                </div>
                <h1 className="font-serif text-5xl md:text-6xl font-light text-foreground text-pretty">
                  I'm So Sorry Anjali
                </h1>
                <p className="text-lg text-muted-foreground font-light">
                  Will you forgive me? 🌹
                </p>
              </div>

              {/* Call to Action */}
              <div className="space-y-6">
                <p className="text-muted-foreground text-base leading-relaxed">
                  I have something special to share with you this Valentine's
                  Day
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMessage(true);
                  }}
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-light hover:opacity-90 transition-all duration-300 hover:scale-110 mx-auto block shadow-lg hover:shadow-xl"
                >
                  Open My Heart
                </button>
              </div>

              {/* Footer hint */}
              <p className="text-xs text-muted-foreground mt-8">
                Click anywhere to create floating hearts
              </p>
            </div>
          ) : (
            <div className="text-center space-y-8 animate-fade-in pt-12">
              {/* Happy Bear with Heart */}
              <div className="flex justify-center">
                <div
                  className="relative animate-bounce"
                  style={{ animationDuration: "3s" }}
                >
                  <img
                    src="/cute-teddy-bear.png"
                    alt="Happy bear with love"
                    
                    sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 224px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Message Card with Steps */}
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl space-y-8 border border-secondary/30">
                <div className="text-sm text-primary font-semibold tracking-widest flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  FROM THE DEPTHS OF MY HEART
                  <Sparkles className="w-4 h-4" />
                </div>

                {/* Steps Component */}
                <Steps
                  steps={apologySteps}
                  currentStep={currentStep}
                  onNext={handleNextStep}
                  onPrev={handlePrevStep}
                  onStepChange={handleStepChange}
                />

                {/* Roses decoration */}
                <div className="flex justify-center py-4">
                  <div className="relative w-32 h-20">
                    <Image
                      src="https://loremflickr.com/400/200/rose,bouquet"
                      alt="Roses"
                      fill
                      sizes="(max-width: 640px) 128px, 128px"
                      className="object-contain opacity-70"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMessage(false);
                    setCurrentStep(0);
                  }}
                  className="px-8 py-3 border-2 border-primary text-primary rounded-full font-light hover:bg-primary/10 transition-all duration-300 hover:scale-105"
                >
                  Back
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    alert(
                      "I mean it. Let's talk about us. I'm here whenever you're ready. 💕",
                    );
                  }}
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-light hover:opacity-90 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                >
                  Let's Talk ❤️
                </button>
              </div>

              {/* PS */}
              <div className="space-y-2 pt-4">
                <p className="text-sm text-muted-foreground italic">
                  P.S. I'm serious about this. Can we set a time to talk?
                </p>
                <p className="text-xs text-secondary">
                  You're my favorite person ✨
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="fixed top-0 right-0 w-72 h-72 bg-secondary/30 rounded-full blur-3xl -z-10 opacity-40" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 opacity-30" />

      {/* Floating decorative bears - hidden on mobile */}
      <div
        className="hidden lg:block fixed top-20 left-10 w-20 h-20 opacity-20 animate-bounce -z-10"
        style={{ animationDuration: "4s" }}
      >
        <Heart className="w-20 h-20 text-primary fill-primary" />
      </div>
      <div
        className="hidden lg:block fixed bottom-32 right-12 w-24 h-24 opacity-15 animate-bounce -z-10"
        style={{ animationDuration: "3.5s", animationDelay: "0.5s" }}
      >
        <Sparkles className="w-24 h-24 text-secondary" />
      </div>
    </div>
  );
}
