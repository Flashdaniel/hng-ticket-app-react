import React from "react";
import styled from "@emotion/styled";
import { Link } from "react-router-dom";

const DashboardContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: var(--spacing-lg);
`;

const DashboardTitle = styled.h1`
  margin-bottom: var(--spacing-xl);
  color: var(--color-text);
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
`;

const StatsCard = styled.div`
  background: white;
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
`;

const StatsLabel = styled.h3`
  color: var(--color-text-light);
  font-size: var(--font-size-base);
  font-weight: 500;
`;

const StatsValue = styled.p`
  font-size: var(--font-size-2xl);
  font-weight: bold;
  color: var(--color-text);
`;

const ActionButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-sm) var(--spacing-lg);
  background-color: var(--color-primary);
  color: white;
  text-decoration: none;
  border-radius: var(--border-radius-md);
  font-weight: 500;
  transition: var(--transition-base);

  &:hover {
    opacity: 0.9;
  }
`;

export const Dashboard: React.FC = () => {
  // Mock data - in a real app, this would come from an API
  const stats = {
    total: 42,
    open: 15,
    inProgress: 18,
    closed: 9,
  };

  return (
    <DashboardContainer>
      <DashboardTitle>Dashboard</DashboardTitle>

      <StatsGrid>
        <StatsCard>
          <StatsLabel>Total Tickets</StatsLabel>
          <StatsValue>{stats.total}</StatsValue>
        </StatsCard>

        <StatsCard>
          <StatsLabel>Open Tickets</StatsLabel>
          <StatsValue style={{ color: "var(--status-open)" }}>
            {stats.open}
          </StatsValue>
        </StatsCard>

        <StatsCard>
          <StatsLabel>In Progress</StatsLabel>
          <StatsValue style={{ color: "var(--status-in-progress)" }}>
            {stats.inProgress}
          </StatsValue>
        </StatsCard>

        <StatsCard>
          <StatsLabel>Closed Tickets</StatsLabel>
          <StatsValue style={{ color: "var(--status-closed)" }}>
            {stats.closed}
          </StatsValue>
        </StatsCard>
      </StatsGrid>

      <ActionButton to="/tickets">Manage Tickets</ActionButton>
    </DashboardContainer>
  );
};
