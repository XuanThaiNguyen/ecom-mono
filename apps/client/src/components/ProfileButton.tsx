"use client";

import { UserButton } from "@clerk/nextjs";
import { ShoppingBagIcon } from "lucide-react";
import { useRouter } from "next/navigation";

const ProfileButton = () => {
  const route = useRouter();

  return (
    <UserButton>
      <UserButton.MenuItems>
        <UserButton.Action
          label="See Orders"
          labelIcon={<ShoppingBagIcon className="w-4 h-4" />}
          onClick={() => route.push("/orders")}
        />
      </UserButton.MenuItems>
    </UserButton>
  );
};

export default ProfileButton;
