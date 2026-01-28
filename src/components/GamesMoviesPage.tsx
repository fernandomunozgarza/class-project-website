export function GamesMoviesPage() {
  // 🖼️ CUSTOMIZATION: Replace the blog post images below with your own
  // Each post has an "image" property where you can add your own image URLs
  const blogPosts = [
    {
      date: "october 31, 2005",
      title: "i see that town...",
      content: `i won't spoil the game, but what would you do if you got a letter from your dead wife, asking you to visit her in a town you two met years ago?`,
      image: "/images/sh2_gamesimage.webp", // 🖼️ Replace with your own image
      tags: ["silent hill 2", "survival horror", "playstation 2", "psychological"]
    },
    {
      date: "september 15, 2003",
      title: "the thing",
      content: `one of my most favorite movies, i also cannot spoil this one. please watch it on your time. the gist is a group of guys in antarctica get stranded. but something is seriously wrong. kurt russell is awesome.`,
      image: "/images/thething_imagecover.jpg", // 🖼️ Replace with your own image
      tags: ["the thing", "horror", "paranoia", "distrust"]
    },
    {
      date: "august 3, 2009", 
      title: "left 4 dead ",
      content: `one of my most favorite co-op games ever made. every thing is meticulously designed and crafted to be immersive. the game pushes you to work together or else, you'll be left for dead. good luck with the undead.`,
      image: "/images/left-4-dead-co-op_gamesimage.jpg", // 🖼️ Replace with your own image
      tags: ["resident evil 4", "preview", "gamecube", "capcom"]
    },
    {
      date: "july 12, 2025",
      title: "i want to believe",
      content: `imagine you're a researcher out in the forest, studying signals. you hear something horrifying out in deep space. but what if it knows you're listening. you never know what can happen. `,
      image: "/images/Voices_of_the_Void_2022_Logo.jpg", // 🖼️ Replace with your own image
      tags: ["voices of the void", "alien", "space", "supernatural"]
    },
    {
      date: "june 5, 2009",
      title: "never live rurally alone",
      content: `this is actually one of my biggest fears and uncomfortable to watch. never watch this alone. the gist is never live alone in the middle of nowhere. if you do, please have a couple guns.`,
      image: "/images/thestrangers.jpg", // Updated image
      tags: ["home invasion", "the strangers", "alone", "being watched"]
    }
  ];

  return (
    <div className="bg-black min-h-[600px] -m-6 p-0">
      {/* Header */}
      <div className="border-b border-gray-800 py-8 px-8 mb-0">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-6xl text-white mb-2 text-center" style={{ fontFamily: 'Crimson Text, Georgia, serif' }}>
            the horror diary
          </h1>
          <p className="text-center text-gray-500 text-sm" style={{ fontFamily: 'Georgia, serif' }}>
            musings on games, films, and the art of fear
          </p>
          <p className="text-center text-gray-600 text-xs mt-2" style={{ fontFamily: 'Georgia, serif' }}>
            est. 2002 | last updated: october 31, 2003
          </p>
        </div>
      </div>

      {/* Two Column Layout */}
      <div 
        className="max-w-4xl mx-auto px-16 py-8 relative"
        style={{
          backgroundImage: `url("/images/silent-hill-4-door.webp")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/70"></div>
        
        {/* Content */}
        <div className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content (Blog Posts) */}
          <div className="lg:col-span-2 space-y-12">
            {blogPosts.map((post, index) => (
              <article key={index} className="border-b border-gray-800 pb-8 last:border-b-0">
                {/* Post Header */}
                <div className="mb-4">
                  <p className="text-gray-600 text-xs mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                    {post.date}
                  </p>
                  <h2 className="text-3xl text-white mb-3" style={{ fontFamily: 'Crimson Text, Georgia, serif' }}>
                    {post.title}
                  </h2>
                  <div className="flex gap-2 flex-wrap mb-4">
                    {post.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="text-xs px-2 py-1 border border-gray-700 text-gray-500"
                        style={{ fontFamily: 'Georgia, serif' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Post Image */}
                <div className="mb-4 border-2 border-gray-700">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-64 object-cover"
                  />
                </div>

                {/* Post Content */}
                <div className="text-gray-400 leading-relaxed space-y-4 text-sm" style={{ fontFamily: 'Georgia, serif' }}>
                  {post.content.split('\n\n').map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>

                {/* Post Footer */}
                <div className="mt-4 pt-4 border-t border-gray-900">
                  <p className="text-gray-700 text-xs" style={{ fontFamily: 'Georgia, serif' }}>
                    posted in: horror gaming & cinema | comments (0)
                  </p>
                </div>
              </article>
            ))}

            {/* Archive Link */}
            <div className="text-center py-8 border-t border-gray-800">
              <p className="text-gray-600 text-sm" style={{ fontFamily: 'Georgia, serif' }}>
                ← older posts | newer posts →
              </p>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* About Section */}
            <div className="border border-gray-800 p-5">
              <h3 className="text-xl text-white mb-3 border-b border-gray-800 pb-2" style={{ fontFamily: 'Crimson Text, Georgia, serif' }}>
                about
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
                a personal chronicle of horror media—games that make you question reality, films that linger long after credits roll. 
                updated whenever the void demands it.
              </p>
            </div>

            {/* Currently Playing */}
            <div className="border border-gray-800 p-5">
              <h3 className="text-xl text-white mb-3 border-b border-gray-800 pb-2" style={{ fontFamily: 'Crimson Text, Georgia, serif' }}>
                currently playing
              </h3>
              <div className="space-y-3">
                <div className="bg-gray-900 border border-gray-800 p-3">
                  <div className="aspect-square bg-gradient-to-br from-gray-800 to-black flex items-center justify-center mb-2 overflow-hidden">
                    <img 
                      src="/images/sh2_cover.webp" 
                      alt="Silent Hill 2 Cover" 
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <p className="text-white text-sm mb-1" style={{ fontFamily: 'Georgia, serif' }}>silent hill 2</p>
                  <p className="text-gray-600 text-xs" style={{ fontFamily: 'Georgia, serif' }}>playstation 2, 2001</p>
                </div>
              </div>
            </div>

            {/* Image Gallery */}
            <div className="border border-gray-800 p-5">
              <h3 className="text-xl text-white mb-3 border-b border-gray-800 pb-2" style={{ fontFamily: 'Crimson Text, Georgia, serif' }}>
                screenshots
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {/* Custom images for gallery */}
                <div className="aspect-square border border-gray-800 overflow-hidden">
                  <img src="/images/l4d2-ss3.jpg" alt="Left 4 Dead 2 Screenshot" className="object-cover w-full h-full" />
                </div>
                <div className="aspect-square border border-gray-800 overflow-hidden">
                  <img src="/images/sh_ss1.webp" alt="Silent Hill Screenshot 1" className="object-cover w-full h-full" />
                </div>
                <div className="aspect-square border border-gray-800 overflow-hidden">
                  <img src="/images/sh2_ss4.webp" alt="Silent Hill 2 Screenshot 4" className="object-cover w-full h-full" />
                </div>
                <div className="aspect-square border border-gray-800 overflow-hidden">
                  <img src="/images/Silent-Hill-4_ss2.jpg" alt="Silent Hill 4 Screenshot 2" className="object-cover w-full h-full" />
                </div>
              </div>
            </div>

            {/* Archives */}
            <div className="border border-gray-800 p-5">
              <h3 className="text-xl text-white mb-3 border-b border-gray-800 pb-2" style={{ fontFamily: 'Crimson Text, Georgia, serif' }}>
                archives
              </h3>
              <div className="space-y-1 text-xs" style={{ fontFamily: 'Georgia, serif' }}>
                <p className="text-gray-500 hover:text-white cursor-pointer">► october 2003 (5)</p>
                <p className="text-gray-600 hover:text-gray-400 cursor-pointer">► september 2003 (8)</p>
                <p className="text-gray-600 hover:text-gray-400 cursor-pointer">► august 2003 (12)</p>
                <p className="text-gray-600 hover:text-gray-400 cursor-pointer">► july 2003 (6)</p>
                <p className="text-gray-600 hover:text-gray-400 cursor-pointer">► june 2003 (9)</p>
              </div>
            </div>

            {/* Links */}
            <div className="border border-gray-800 p-5">
              <h3 className="text-xl text-white mb-3 border-b border-gray-800 pb-2" style={{ fontFamily: 'Crimson Text, Georgia, serif' }}>
                blogroll
              </h3>
              <div className="space-y-1 text-xs" style={{ fontFamily: 'Georgia, serif' }}>
                <p className="text-gray-500 hover:text-white cursor-pointer">→ ign horror reviews</p>
                <p className="text-gray-500 hover:text-white cursor-pointer">→ silent hill forums</p>
                <p className="text-gray-500 hover:text-white cursor-pointer">→ the horror movies blog</p>
                <p className="text-gray-500 hover:text-white cursor-pointer">→ gamefaqs</p>
              </div>
            </div>

            {/* Visitor Counter (classic!) */}
            <div className="border border-gray-800 p-5 text-center">
              <p className="text-gray-600 text-xs mb-2" style={{ fontFamily: 'Georgia, serif' }}>visitors:</p>
              <div className="bg-black border border-gray-700 px-3 py-2 inline-block">
                <span className="text-white text-sm font-mono">003847</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

      {/* Footer */}
      <div className="border-t border-gray-800 mt-12 py-6 text-center">
        <p className="text-gray-700 text-xs" style={{ fontFamily: 'Georgia, serif' }}>
          © 2003 the horror diary | powered by caffeine and existential dread
        </p>
        <p className="text-gray-800 text-xs mt-1" style={{ fontFamily: 'Georgia, serif' }}>
          best viewed in internet explorer 6.0 at 1024x768
        </p>
      </div>
    </div>
  );
}