'use client';

import Image from 'next/image';
import { heroData, siteConfig } from '@/data';
import AgentField from '@/components/ui/agent-field';

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContactAndFocus = () => {
    const contactElement = document.querySelector('#contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
      
      // Use scroll event listener to detect when scroll completes
      let scrollTimeout: NodeJS.Timeout;
      
      const handleScrollEnd = () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          // Scroll has stopped, focus the input
          const nameInput = document.querySelector('input[name="name"]') as HTMLInputElement;
          if (nameInput) {
            nameInput.focus();
          }
          // Remove the event listener after focusing
          window.removeEventListener('scroll', handleScrollEnd);
        }, 100); // 100ms delay after scroll stops
      };
      
      // Add scroll listener
      window.addEventListener('scroll', handleScrollEnd, { passive: true });
    }
  };

  return (
    <section id="home" className="hero">
      <AgentField />
      <div className="hero-content">
        <div className="hero-text fade-in">
          {heroData.focus && (
            <p className="hero-eyebrow">{heroData.focus.join(' · ')}</p>
          )}
          <h1>
            {siteConfig.sections.hero.greeting}{' '}
            <span>{heroData.name}</span>
          </h1>
          
          <h2>{heroData.title}</h2>
          
          <p>{heroData.description}</p>

          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              {siteConfig.sections.hero.buttons.viewWork}
            </button>
            
            <button 
              className="btn btn-secondary"
              onClick={scrollToContactAndFocus}
            >
              {siteConfig.sections.hero.buttons.contact}
            </button>
          </div>
        </div>

        <div className="hero-image slide-in-right delay-2">
          <Image
            src={heroData.image}
            alt={`${heroData.name} profile photo`}
            width={400}
            height={400}
            className="profile-image"
            priority
          />
        </div>
      </div>
    </section>
  );
}
