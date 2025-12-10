import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const AnimatedHikeCard = React.forwardRef(
  ({ title, images = [], stats = [], description, href, className, onClick }, ref) => {
    const handleClick = (e) => {
      if (onClick) {
        e.preventDefault();
        onClick();
      }
    };

    const Component = href ? "a" : "div";
    
    return (
      <Component
        ref={ref}
        href={href}
        onClick={handleClick}
        className={cn(
          "group relative block w-full max-w-sm cursor-pointer rounded-2xl border bg-white p-6 text-gray-900 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg lg:max-w-md",
          className
        )}
        aria-label={`Learn more about ${title}`}
      >
        <div className="flex flex-col">
          {/* Card Header: Title and Arrow */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tighter">{title}</h2>
            <ArrowRight className="h-6 w-6 transition-transform duration-300 ease-in-out group-hover:translate-x-1" />
          </div>

          {/* Stacked Images with Hover Animation */}
          {images.length > 0 && (
            <div className="relative mb-6 h-32">
              {images.map((src, index) => (
                <div
                  key={index}
                  className={cn(
                    "absolute h-full w-[40%] overflow-hidden rounded-lg border-2 border-white shadow-md transition-all duration-300 ease-in-out",
                    "group-hover:translate-x-[var(--tx)] group-hover:rotate-[var(--r)]"
                  )}
                  style={{
                    transform: `translateX(${index * 32}px)`,
                    '--tx': `${index * 80}px`,
                    '--r': `${index * 5 - 5}deg`,
                    zIndex: images.length - index,
                  }}
                >
                  <img
                    src={src}
                    alt={`${title} view ${index + 1}`}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Stats Section */}
          {stats.length > 0 && (
            <div className="mb-4 flex items-center space-x-4 text-sm text-gray-600">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center space-x-1.5">
                  {stat.icon}
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Description */}
          <p className="text-sm leading-relaxed text-gray-600">
            {description}
          </p>
        </div>
      </Component>
    );
  }
);

AnimatedHikeCard.displayName = "AnimatedHikeCard";