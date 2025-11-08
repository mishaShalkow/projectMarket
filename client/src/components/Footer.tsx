import { messengers } from "@/data/messengers";
import { Mail, MessageCircle, ShoppingBag, Send } from "lucide-react";

function getIcon(iconName: string) {
  switch (iconName) {
    case "telegram":
      return <Send size={24} />;
    case "whatsapp":
      return <MessageCircle size={24} />;
    case "mail":
      return <Mail size={24} />;
    case "shopping-bag":
      return <ShoppingBag size={24} />;
    default:
      return <MessageCircle size={24} />;
  }
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-12">
      <div className="container py-8">
        <div className="flex flex-col items-center gap-6">
          {/* Messenger Links */}
          <div>
            <h3 className="text-center font-semibold text-foreground mb-4">
              Свяжитесь с нами
            </h3>
            <div className="flex gap-4 flex-wrap justify-center">
              {messengers.map(messenger => (
                <a
                  key={messenger.id}
                  href={messenger.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={messenger.name}
                  className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors duration-300 text-foreground"
                  aria-label={`Contact via ${messenger.name}`}
                >
                  {getIcon(messenger.icon)}
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground border-t border-border pt-6 w-full">
            <p>© 2025 Shakutina Clothes. Все права защищены.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
