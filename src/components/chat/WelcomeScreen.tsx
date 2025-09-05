import { MessageCircle, Users, FileText, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import aiAvatar from "@/assets/ai-avatar.png";

interface WelcomeScreenProps {
  onQuickQuestion: (question: string) => void;
}

const QUICK_QUESTIONS = [
  {
    icon: <Users className="w-5 h-5" />,
    title: "Company Overview",
    question: "Tell me about BirlaSoft's culture, values, and organizational structure",
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: "Onboarding Documents",
    question: "What are the key documents and policies I need to review as a new joiner?",
  },
  {
    icon: <Settings className="w-5 h-5" />,
    title: "Tools & Resources",
    question: "What systems, tools, and resources will I need access to?",
  },
  {
    icon: <MessageCircle className="w-5 h-5" />,
    title: "Getting Started",
    question: "What are my first steps and key contacts for onboarding?",
  },
];

export const WelcomeScreen = ({ onQuickQuestion }: WelcomeScreenProps) => {
  return (
    <div className="h-full flex items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-8">
        {/* Welcome Header */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto shadow-chat">
            <img 
              src={aiAvatar} 
              alt="AI Assistant" 
              className="w-12 h-12 rounded-full"
            />
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome to BirlaSoft
            </h1>
            <p className="text-lg text-muted-foreground">
              Your AI-powered onboarding assistant. Get instant answers from company documents and resources to help you get started.
            </p>
          </div>
        </div>

        {/* Quick Start Questions */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground text-center">
            Quick Start Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {QUICK_QUESTIONS.map((item, index) => (
              <Card
                key={index}
                className="cursor-pointer transition-all duration-200 hover:shadow-chat hover:scale-105 border-chat-border"
                onClick={() => onQuickQuestion(item.question)}
              >
                <CardContent className="p-4 flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-chat rounded-lg flex items-center justify-center">
                    <div className="text-primary">
                      {item.icon}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.question}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Or ask any question about BirlaSoft policies, procedures, benefits, or your role. I'll search through our documents to provide accurate answers.
          </p>
          
          <Button
            variant="outline"
            size="lg"
            onClick={() => onQuickQuestion("I have a specific question")}
            className="bg-gradient-chat border-chat-border hover:shadow-soft"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Ask a Custom Question
          </Button>
        </div>
      </div>
    </div>
  );
};