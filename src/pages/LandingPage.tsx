import React from "react";
import { Link } from "react-router-dom";
import styled from "@emotion/styled";

const HeroSection = styled.section`
  position: relative;
  min-height: 80vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, var(--color-primary) 0%, #2980b9 100%);
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 150px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23ffffff' fill-opacity='1' d='M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E")
      no-repeat bottom;
    background-size: cover;
  }
`;

const HeroContent = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
  color: white;
  text-align: center;
  position: relative;
  z-index: 1;
`;

const Title = styled.h1`
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-lg);
`;

const Subtitle = styled.p`
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-xl);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const CTAButtons = styled.div`
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
`;

const CTAButton = styled(Link)`
  padding: var(--spacing-md) var(--spacing-xl);
  border-radius: var(--border-radius-md);
  font-weight: 500;
  text-decoration: none;
  transition: var(--transition-base);

  &.primary {
    background-color: white;
    color: var(--color-primary);

    &:hover {
      background-color: var(--color-background);
      transform: translateY(-2px);
    }
  }

  &.secondary {
    border: 2px solid white;
    color: white;

    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
      transform: translateY(-2px);
    }
  }
`;

const DecorativeCircle = styled.div`
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);

  &.circle1 {
    width: 300px;
    height: 300px;
    top: -50px;
    right: -50px;
  }

  &.circle2 {
    width: 200px;
    height: 200px;
    bottom: 100px;
    left: -50px;
  }
`;

const FeaturesSection = styled.section`
  padding: var(--spacing-xl) 0;
  background-color: var(--color-background);
`;

const FeaturesGrid = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-xl);
`;

const FeatureCard = styled.div`
  background: white;
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
  text-align: center;
`;

export const LandingPage: React.FC = () => {
  return (
    <>
      <HeroSection>
        <DecorativeCircle className="circle1" />
        <DecorativeCircle className="circle2" />
        <HeroContent>
          <Title>Streamline Your Support Workflow</Title>
          <Subtitle>
            Efficiently manage customer tickets, track issues, and deliver
            exceptional support with our intuitive ticket management system.
          </Subtitle>
          <CTAButtons>
            <CTAButton to="/auth/signup" className="primary">
              Get Started
            </CTAButton>
            <CTAButton to="/auth/login" className="secondary">
              Login
            </CTAButton>
          </CTAButtons>
        </HeroContent>
      </HeroSection>

      <FeaturesSection>
        <FeaturesGrid>
          <FeatureCard>
            <h3>Easy Ticket Management</h3>
            <p>
              Create, track, and resolve tickets efficiently with our intuitive
              interface.
            </p>
          </FeatureCard>
          <FeatureCard>
            <h3>Real-time Updates</h3>
            <p>Stay informed with instant notifications and status updates.</p>
          </FeatureCard>
          <FeatureCard>
            <h3>Detailed Analytics</h3>
            <p>
              Track performance metrics and identify trends with comprehensive
              reports.
            </p>
          </FeatureCard>
        </FeaturesGrid>
      </FeaturesSection>
    </>
  );
};
