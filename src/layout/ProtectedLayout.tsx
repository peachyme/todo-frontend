// src/components/ProtectedLayout.tsx
import type { ReactNode } from 'react';
import { Header } from './Header';

interface Props {
  children: ReactNode;
}

const ProtectedLayout = ({ children }: Props) => {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
};

export default ProtectedLayout;
