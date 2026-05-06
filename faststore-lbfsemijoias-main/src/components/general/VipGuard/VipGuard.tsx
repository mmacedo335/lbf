import React, { useState, useEffect } from "react";
import { useSession } from "src/sdk/session";
import LoginModal from "../../ui/LoginModal";

interface VipGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const VipGuard: React.FC<VipGuardProps> = ({ children, fallback }) => {
  const { person } = useSession();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    if (!person) {
      setIsLoginModalOpen(true);
    }
  }, [person]);

  if (!person) {
    return (
      <>
        {fallback || (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "50vh",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <h3>Área VIP</h3>
            <p>Faça login para acessar esta área exclusiva. </p>
          </div>
        )}
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
        />
      </>
    );
  }

  return <>{children}</>;
};

export default VipGuard;
