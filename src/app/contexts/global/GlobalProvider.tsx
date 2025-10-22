import React from "react";
import { StorageProviderGroup } from "./storage";
import { AuthProviderGroup } from "./auth";
import { UserProviderGroup } from "./user";
import { UIProviderGroup } from "./ui";
import { AppProviderGroup } from "./app";

const GlobalProviders = ({ children }: { children: React.ReactNode }) => {
    return (
        <StorageProviderGroup>
            <UserProviderGroup>
                <AuthProviderGroup>
                    <AppProviderGroup>
                        <UIProviderGroup>
                            {children}
                        </UIProviderGroup>
                    </AppProviderGroup>
                </AuthProviderGroup>
            </UserProviderGroup>
        </StorageProviderGroup>
    );
};

export default GlobalProviders;