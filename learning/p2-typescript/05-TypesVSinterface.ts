// 1. Interface & 'extends'
interface BaseEntity {
  id: string;
}

interface User extends BaseEntity {
  name: string;
  email: string;
}

// 2. Type Alias & Intersection ('&')
type Timestamps = {
  createdAt: Date;
};

type AdminUser = User & Timestamps & {
  permissions: string[];
};

const adminUser: AdminUser = {
  id: "a1",
  name: "Priya",
  email: "priya@example.com",
  createdAt: new Date("2026-12-21T00:00:00Z"),
  permissions: ["read", "write"],
};
console.log("adminUser:", adminUser);

// 3. Excess Property Checks (happens on direct object literals)
const validUser: User = {
  id: "u1",
  name: "Sam",
  email: "sam@example.com",
  // role: "admin", // Compile-time error: Object literal may only specify known properties
};
console.log("validUser:", validUser);

// 4. Structural Typing ("Duck Typing" - shape matters, not the type name)
const extraDataObject = {
  id: "u2",
  name: "Jordan",
  email: "jordan@example.com",
  extraField: 123, // Allowed in a separate variable
};

// Works because 'extraDataObject' has all required properties of 'User'
const structuralUser: User = extraDataObject;
console.log("structuralUser:", structuralUser);
console.log("same object reference:", structuralUser === extraDataObject);

// 5. Record<Keys, Type> (creating strict dictionary/map objects)
type FeatureFlags = Record<"darkMode" | "betaAccess" | "analytics", boolean>;

const appConfig: FeatureFlags = {
  darkMode: true,
  betaAccess: false,
  analytics: true,
};
console.log("appConfig:", appConfig);
console.log("darkMode enabled:", appConfig.darkMode);
