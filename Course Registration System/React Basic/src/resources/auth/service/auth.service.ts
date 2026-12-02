export type AuthSession = {
  user: {
    permissions: string[];
    roles: string[];
  };
};

export async function signIn(_credentials: {
  identifier: string;
  password: string;
}): Promise<AuthSession> {
  return {
    user: {
      permissions: [],
      roles: [],
    },
  };
}
