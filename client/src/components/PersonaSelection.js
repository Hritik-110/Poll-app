import React, { useState } from 'react';
import { BookOpen, Users, Sparkles, ArrowRight } from 'lucide-react';

const PersonaSelection = ({ onSelect }) => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const handleCardClick = (persona) => {
    setSelectedCard(persona);
    setTimeout(() => {
      onSelect(persona);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-30 animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-5xl relative z-10">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Sparkles className="w-12 h-12 text-yellow-400 animate-spin" />
                <div className="absolute inset-0 w-12 h-12 bg-yellow-400 rounded-full filter blur-lg opacity-50 animate-pulse"></div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-6 animate-pulse">
              Welcome to Poll App
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Choose your role and dive into the world of interactive polling with 
              <span className="text-purple-400 font-semibold"> real-time results</span> and 
              <span className="text-blue-400 font-semibold"> instant engagement</span>
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Instructor Card */}
            <div 
              onClick={() => handleCardClick('teacher')}
              onMouseEnter={() => setHoveredCard('teacher')}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group cursor-pointer relative overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-600/20 backdrop-blur-lg rounded-2xl p-8 border-2 transition-all duration-500 transform hover:scale-105 ${
                selectedCard === 'teacher' ? 'animate-pulse scale-105' :
                hoveredCard === 'teacher' 
                  ? 'border-blue-400 shadow-2xl shadow-blue-500/25 -translate-y-2' 
                  : 'border-white/20 hover:border-blue-400/50'
              }`}
            >
              {/* Animated Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-600/10 transition-opacity duration-500 ${
                hoveredCard === 'teacher' ? 'opacity-100' : 'opacity-0'
              }`}></div>

              <div className="relative text-center">
                {/* Icon Container */}
                <div className={`w-24 h-24 mx-auto mb-8 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center transition-all duration-500 ${
                  hoveredCard === 'teacher' ? 'rotate-12 scale-110' : 'rotate-0 scale-100'
                }`}>
                  <BookOpen className="w-12 h-12 text-white" />
                  {hoveredCard === 'teacher' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl animate-ping opacity-75"></div>
                  )}
                </div>
                
                <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  Teacher
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6 group-hover:text-gray-100 transition-colors duration-300">
                  Create compelling questions, monitor real-time engagement, and guide dynamic learning experiences
                </p>

                {/* Feature Pills */}
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  {['Real-time Analytics', 'Question Builder', 'Live Controls'].map((feature, index) => (
                    <span key={index} className={`px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-400/30 transition-all duration-300 ${
                      hoveredCard === 'teacher' ? 'bg-blue-500/30 border-blue-400/50' : ''
                    }`}>
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Arrow Indicator */}
                <div className={`transition-all duration-300 ${
                  hoveredCard === 'teacher' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}>
                  <ArrowRight className="w-6 h-6 text-blue-400 mx-auto" />
                </div>
              </div>
            </div>

            {/* Participant Card */}
            <div 
              onClick={() => handleCardClick('student')}
              onMouseEnter={() => setHoveredCard('student')}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group cursor-pointer relative overflow-hidden bg-gradient-to-br from-pink-500/20 to-orange-500/20 backdrop-blur-lg rounded-2xl p-8 border-2 transition-all duration-500 transform hover:scale-105 ${
                selectedCard === 'student' ? 'animate-pulse scale-105' :
                hoveredCard === 'student' 
                  ? 'border-pink-400 shadow-2xl shadow-pink-500/25 -translate-y-2' 
                  : 'border-white/20 hover:border-pink-400/50'
              }`}
            >
              {/* Animated Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r from-pink-500/10 to-orange-500/10 transition-opacity duration-500 ${
                hoveredCard === 'student' ? 'opacity-100' : 'opacity-0'
              }`}></div>

              <div className="relative text-center">
                {/* Icon Container */}
                <div className={`w-24 h-24 mx-auto mb-8 rounded-2xl bg-gradient-to-r from-pink-500 to-orange-500 flex items-center justify-center transition-all duration-500 ${
                  hoveredCard === 'student' ? 'rotate-12 scale-110' : 'rotate-0 scale-100'
                }`}>
                  <Users className="w-12 h-12 text-white" />
                  {hoveredCard === 'student' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-orange-500 rounded-2xl animate-ping opacity-75"></div>
                  )}
                </div>
                
                <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-pink-400 transition-colors duration-300">
                  Student
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6 group-hover:text-gray-100 transition-colors duration-300">
                  Engage with interactive polls, see live results unfold, and be part of the collective intelligence
                </p>

                {/* Feature Pills */}
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  {['Instant Voting', 'Live Results', 'Interactive UI'].map((feature, index) => (
                    <span key={index} className={`px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm border border-pink-400/30 transition-all duration-300 ${
                      hoveredCard === 'student' ? 'bg-pink-500/30 border-pink-400/50' : ''
                    }`}>
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Arrow Indicator */}
                <div className={`transition-all duration-300 ${
                  hoveredCard === 'student' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}>
                  <ArrowRight className="w-6 h-6 text-pink-400 mx-auto" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12">
            <p className="text-gray-400 text-sm">
              Ready to transform your polling experience? Select your role above to get started.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaSelection;