import { useState } from 'react';

interface Thought {
  text: string;
  id: number;
}

interface ThoughtsPageProps {
  onNavigate: (page: string) => void;
}

export function ThoughtsPage({ onNavigate }: ThoughtsPageProps) {
  const [currentThought, setCurrentThought] = useState(0);

  // 💭 CUSTOMIZATION: Add your own thoughts/messages here
  // Keep them short and impactful, just like Adult Swim bumps
  // 
  // HOW TO ADD MORE THOUGHTS:
  // 1. Copy the structure below (the object with id and text)
  // 2. Increment the id number (next would be 9, then 10, etc.)
  // 3. Write your thought in the text field
  // 4. Use \n for line breaks to split text across multiple lines
  // 
  // Example:
  // {
  //   id: 9,
  //   text: "your custom thought here\nspread across\nmultiple lines"
  // },
  const thoughts: Thought[] = [
    {
      id: 1,
      text: "i hate being a cs major\nthe work is soulless\nand the humanities are disrespected"
    },
    {
      id: 2,
      text: "what's good?"
    },
    {
      id: 3,
      text: "isn't it weird motley crue sings about being with teens"
    },
    {
      id: 4,
      text: "unfortunately the hispanic community is very behind progressively"
    },
    {
      id: 5,
      text: "little caesars is the goat"
    },
    {
      id: 6,
      text: "maybe i'm too young to know what the world is supposed to be"
    },
    {
      id: 7,
      text: "but it's not supposed to be this"
    },
    {
      id: 8,
      text: "it can't be this"
    },
    {
      id: 9,
      text: "lebron is the GOAT"
    },
    {
      id: 10,
      text: "little caesars is the food of the people"
    },
    {
      id: 11,
      text: "canes is carried by the sauce"
    }
    // 💭 ADD MORE THOUGHTS HERE - just copy the format above!
  ];

  const nextThought = () => {
    setCurrentThought((prev) => (prev + 1) % thoughts.length);
  };

  const prevThought = () => {
    setCurrentThought((prev) => (prev - 1 + thoughts.length) % thoughts.length);
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center -m-6">
      {/* Main thought display */}
      <div className="text-center px-8 max-w-3xl">
        <p 
          className="text-white text-2xl md:text-3xl lg:text-4xl leading-relaxed whitespace-pre-line"
          style={{ 
            fontFamily: 'Courier New, Courier, monospace',
            fontWeight: 'normal',
            letterSpacing: '0.05em'
          }}
        >
          {thoughts[currentThought].text}
        </p>

        {/* Small navigation hint at bottom */}
        <div className="mt-16">
          <p 
            className="text-gray-600 text-xs"
            style={{ fontFamily: 'Courier New, Courier, monospace' }}
          >
            {currentThought + 1} / {thoughts.length}
          </p>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prevThought}
        className="fixed left-8 top-1/2 -translate-y-1/2 text-gray-700 hover:text-white transition-colors text-4xl"
        style={{ fontFamily: 'Courier New, Courier, monospace' }}
      >
        ‹
      </button>
      <button
        onClick={nextThought}
        className="fixed right-8 top-1/2 -translate-y-1/2 text-gray-700 hover:text-white transition-colors text-4xl"
        style={{ fontFamily: 'Courier New, Courier, monospace' }}
      >
        ›
      </button>

      {/* Adult Swim style corner mark */}
      <div className="fixed bottom-4 right-4">
        <p 
          className="text-white text-xs opacity-30"
          style={{ fontFamily: 'Courier New, Courier, monospace' }}
        >
          [adult swim]
        </p>
      </div>

      {/* Home button */}
      <button
        onClick={() => onNavigate('main')}
        className="fixed top-4 left-4 text-gray-700 hover:text-white transition-colors px-3 py-2 border border-gray-700 hover:border-white rounded"
        style={{ fontFamily: 'Courier New, Courier, monospace' }}
        title="Return to Main Page"
      >
        <span className="text-sm">← home</span>
      </button>
    </div>
  );
}