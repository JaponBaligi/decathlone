export function useAuth() {
  const auth = useAuthStore()
  return {
    user: computed(() => auth.user),
    isAuthenticated: computed(() => auth.isAuthenticated),
    displayName: computed(() => auth.displayName),
    login: auth.login,
    register: auth.register,
    logout: auth.logout,
    bootstrap: auth.bootstrap,
  }
}
