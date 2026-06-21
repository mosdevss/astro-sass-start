import { services } from "./services";
import type { Service, ServiceTier } from "./services";

export type ServiceSlug = (typeof services)[number]["slug"];

/** Narrows an arbitrary string (e.g. a route param) to a known ServiceSlug. */
// export function isServiceSlug(value: string): value is ServiceSlug {
//   return services.some((service) => service.slug === value);
// }

export function getServiceBySlug(slug: ServiceSlug): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getWebDesignService() {
  return getServiceBySlug("web-design");
}

// export function getServicesByCategory(
//   category: ServiceCategory,
// ): readonly Service[] {
//   return services.filter((service) => service.category === category);
// }

// export function getFeaturedServices(): readonly Service[] {
//   return services.filter((service) => service.featured);
// }

export function getEcommerceService() {
  return getServiceBySlug("ecommerce");
}

export function getMaintenanceService() {
  return getServiceBySlug("maintenance");
}

export function getTier(
  serviceSlug: ServiceSlug,
  tierSlug: string,
): ServiceTier | undefined {
  const service = getServiceBySlug(serviceSlug);
  return service?.tiers.find((tier) => tier.slug === tierSlug);
}

/** Returns every service, unfiltered. */
export function getAllServices(): readonly Service[] {
  return services;
}
