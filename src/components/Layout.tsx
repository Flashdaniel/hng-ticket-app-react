import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import styled from "@emotion/styled";

const Header = styled.header`
  background: white;
  box-shadow: var(--shadow-sm);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) 0;
  max-width: 1440px;
  margin: 0 auto;
  padding: var(--spacing-md) var(--spacing-lg);
`;

const Logo = styled(Link)`
  font-size: var(--font-size-xl);
  font-weight: bold;
  color: var(--color-primary);
  text-decoration: none;
`;

const NavLinks = styled.div`
  display: flex;
  gap: var(--spacing-md);
  align-items: center;
`;

const NavLink = styled(Link)`
  color: var(--color-text);
  text-decoration: none;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  transition: var(--transition-base);

  &:hover {
    background-color: var(--color-border);
  }
`;

const LogoutButton = styled.button`
  background: none;
  border: none;
  color: var(--color-error);
  cursor: pointer;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  transition: var(--transition-base);

  &:hover {
    background-color: var(--color-border);
  }
`;

const Main = styled.main`
  margin-top: 64px; // Height of the header
  min-height: calc(100vh - 64px);
`;

const Footer = styled.footer`
  background: var(--color-text);
  color: white;
  padding: var(--spacing-xl) 0;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Layout: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  return (
    <>
      <Header>
        <Nav>
          <Logo to="/">TicketApp</Logo>
          <NavLinks>
            {isAuthenticated ? (
              <>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/tickets">Tickets</NavLink>
                <LogoutButton onClick={logout}>Logout</LogoutButton>
              </>
            ) : (
              location.pathname !== "/auth/login" &&
              location.pathname !== "/auth/signup" && (
                <>
                  <NavLink to="/auth/login">Login</NavLink>
                  <NavLink to="/auth/signup">Sign Up</NavLink>
                </>
              )
            )}
          </NavLinks>
        </Nav>
      </Header>

      <Main>
        <Outlet />
      </Main>

      <Footer>
        <FooterContent>
          <div>© 2023 TicketApp. All rights reserved.</div>
          <NavLinks>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </NavLinks>
        </FooterContent>
      </Footer>
    </>
  );
};
