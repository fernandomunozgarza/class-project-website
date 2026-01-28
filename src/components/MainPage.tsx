export function MainPage() {
  return (
    <div className="bg-black min-h-screen -m-6 p-0 relative">
      {/* Background layer - can be replaced with image */}
      <div className="absolute inset-0 bg-black"></div>
      
      {/* Content overlay */}
      <div className="relative z-10">
        {/* Hero Image */}
        <div className="w-full h-[600px] border-b-2 border-white">
          <img 
            src="/images/main_real_placeholder.jpeg" 
            alt="Hero" 
            className="w-full h-full object-cover"
            style={{ objectPosition: '50% 0%' }}
          />
        </div>

        {/* Main Content - Centered */}
        <div className="max-w-4xl mx-auto p-12 text-center">
          {/* BIOS Header */}
          <div className="mb-12 pb-6 border-b border-white">
            <p className="text-white font-mono text-xs mb-2">SYSTEM BOOT v1.30.26</p>
            <h1 className="text-5xl font-mono text-white mb-4 tracking-widest">
              HUMAN.AFTER.ALL
            </h1>
            <p className="text-gray-400 font-mono text-sm">
              C:\{'>'} THE_COLLECTIVE_UNCONSCIOUS.EXE
            </p>
          </div>

          {/* Main Content Box - All in One */}
          <div className="mb-12 p-12">
            {/* Mission Statement */}
            <div className="mb-12 pb-12 border-b border-gray-700">
              <h2 className="text-xl font-mono text-white mb-6 tracking-wider">
                {'>'} WHAT?
              </h2>
              <p className="text-gray-300 font-mono leading-loose mb-4 text-sm">
                This is (eventually) an immersive, multi-medium narrative that connects with audiences through entertainment,
products, and social media.
              </p>
              <p className="text-gray-300 font-mono leading-loose text-sm">
                This is (eventually) a platform that will host the beauty and rawness of the human experience.
              </p>
            </div>

            {/* Core Concept */}
            <div className="mb-12 pb-12 border-b border-gray-700">
              <h2 className="text-xl font-mono text-white mb-6 tracking-wider">
                {'>'} CORE CONCEPT
              </h2>
              <p className="text-gray-300 font-mono leading-loose mb-4 text-sm">
                If everything has no meaning.
              </p>
              <p className="text-gray-300 font-mono leading-loose mb-4 text-sm">
                But also does.
              </p>
              <p className="text-gray-300 font-mono leading-loose text-sm">
                Then we can make something authentic somewhere it doesn't exist.
              </p>
            </div>

            {/* Core Mechanics */}
            <div className="mb-12 pb-12 border-b border-gray-700">
              <h2 className="text-xl font-mono text-white mb-6 tracking-wider">
                {'>'} SYSTEM FEATURES
              </h2>
              <div className="space-y-6 text-sm">
                <div>
                  <p className="text-white font-mono mb-2">[01] DON'T MISS IT</p>
                  <p className="text-gray-400 font-mono leading-relaxed">
                    Content will appear and disappear. Events will occur only in real time, never to be experienced again.
                  </p>
                </div>
                <div>
                  <p className="text-white font-mono mb-2">[02] CRITICSM</p>
                  <p className="text-gray-400 font-mono leading-relaxed">
                    You are the critic. Leave constructive feedback on everything
                  </p>
                </div>
                <div>
                  <p className="text-white font-mono mb-2">[03] LIVE FOREVER?</p>
                  <p className="text-gray-400 font-mono leading-relaxed">
                    Nothing stays unless you want to, but the internet never forgets.
                  </p>
                </div>
                <div>
                  <p className="text-white font-mono mb-2">[04] NO SLOP</p>
                  <p className="text-gray-400 font-mono leading-relaxed">
                    All human-generated content, or at least whatever you call humans now.
                  </p>
                </div>
              </div>
            </div>

            {/* Philosophy */}
            <div className="mb-12 pb-12 border-b border-gray-700">
              <h2 className="text-xl font-mono text-white mb-6 tracking-wider">
                {'>'} PHILOSOPHY
              </h2>
              <p className="text-gray-300 font-mono leading-loose mb-4 text-sm">
                Romanticism told us the world is beautiful, that the world exists for us.
                </p>
              <p className="text-gray-300 font-mono leading-loose mb-4 text-sm">
                Postmodernism told us that it's all a scam, and that it's all pointless.
              </p>
              <p className="text-gray-300 font-mono leading-loose mb-6 text-sm">
                But we can balance it, hope meanwhile not being taken for a fool.
              </p>
              <p className="text-white font-mono italic text-base border-t border-b border-gray-600 py-4">
                "The void stares back, and we retweet it."
              </p>
            </div>

            {/* Anti-Features */}
            <div className="mb-12 pb-12 border-b border-gray-700">
              <h2 className="text-xl font-mono text-white mb-6 tracking-wider">
                {'>'} WHAT THIS IS NOT
              </h2>
              <div className="space-y-2 text-sm font-mono text-gray-400">
                <p>{'>'} No algorithms</p>
                <p>{'>'} No infinite scroll</p>
                <p>{'>'} No push notifications</p>
                <p>{'>'} No "growth hacking"</p>
                <p>{'>'} No corporations</p>
                <p>{'>'} No advertising</p>
                <p className="text-white mt-6 pt-4 border-t border-gray-700">
                  {'>'} This is ours.
                </p>
              </div>
            </div>
          </div>

          {/* Closing */}
          <div className="mb-12 border-t border-b border-white py-12">
            <p className="text-white text-2xl font-mono mb-4 tracking-wide">
              LIFE'S THE BIGGEST TROLL
            </p>
            <p className="text-white text-2xl font-mono mb-6 tracking-wide">
               BUT THE JOKE IS ON US
            </p>
            <p className="text-gray-500 text-sm font-mono leading-relaxed">
              Yeah, the joke's you showed up
            </p>
          </div>

          {/* Terminal Footer */}
          <div className="text-gray-600 text-xs font-mono">
            <p className="mb-2">SYSTEM STATUS: ALIVE</p>
            <p className="mb-2">USERS ONLINE: US</p>
            <p className="mb-6">UPTIME: FOREVER</p>
            <div className="border border-gray-800 p-4 bg-black/50">
              <p>C:\whatdoesitall{'>'} mean</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}