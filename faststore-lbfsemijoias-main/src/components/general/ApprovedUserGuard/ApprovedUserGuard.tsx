import React, { memo } from "react";
import { useSession } from "src/sdk/session";

interface ApprovedUserGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const ApprovedUserGuard: React.FC<ApprovedUserGuardProps> = memo(
  ({ children, fallback = null }) => {
    const { person } = useSession();

    if (!person) {
      return <>{fallback}</>;
    }

    return <>{children}</>;
  }
);

ApprovedUserGuard.displayName = "ApprovedUserGuard";

export default ApprovedUserGuard;
