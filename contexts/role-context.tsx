import { createContext, useContext, useState, ReactNode } from 'react';

/**
 * Rollentyp-Definition für den Rollenkontext.
 * Repräsentiert die möglichen Rollenwerte, die in den Einstellungen ausgewählt werden können.
 */
export type Role = 'students' | 'employees' | 'guests' | '';

/**
 * Typdefinition für den RoleContext.
 * Stellt den aktuellen Rollenzustand und eine Funktion zum Aktualisieren bereit.
 */
type RoleContextType = {
  role: Role;
  setRole: (role: Role) => void;
};

// Erstelle den React-Kontext für die Rollenverwaltung
const RoleContext = createContext<RoleContextType | undefined>(undefined);

/**
 * RoleProvider-Komponente, die die App umschließt, um die Rollenzustandsverwaltung bereitzustellen.
 * Dieser Provider macht den Rollenzustand für alle Kindkomponenten verfügbar.
 * 
 * @param children - Die Kindkomponenten, die Zugriff auf den Rollenkontext haben werden
 */
export function RoleProvider({ children }: { children: ReactNode }) {
  // Initialisiere den Rollenzustand mit einem leeren String (standardmäßig keine Rolle ausgewählt)
  const [role, setRole] = useState<Role>('');

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
}

/**
 * Benutzerdefinierter Hook zum Zugriff auf den Rollenkontext.
 * Dieser Hook bietet Zugriff auf die aktuelle Rolle und die setRole-Funktion.
 * 
 * @throws Error wenn außerhalb eines RoleProviders verwendet
 * @returns Objekt mit der aktuellen Rolle und der setRole-Funktion
 */
export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}

