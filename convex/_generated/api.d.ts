/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as adapters_convex_auth from "../adapters/convex/auth.js";
import type * as adapters_convex_automation from "../adapters/convex/automation.js";
import type * as adapters_convex_composition from "../adapters/convex/composition.js";
import type * as adapters_convex_loans from "../adapters/convex/loans.js";
import type * as adapters_convex_scheduler from "../adapters/convex/scheduler.js";
import type * as adapters_convex_tools from "../adapters/convex/tools.js";
import type * as adapters_convex_users from "../adapters/convex/users.js";
import type * as application_automationCommandService from "../application/automationCommandService.js";
import type * as application_automationQueryService from "../application/automationQueryService.js";
import type * as application_availability from "../application/availability.js";
import type * as application_loanCommandService from "../application/loanCommandService.js";
import type * as application_loanQueryService from "../application/loanQueryService.js";
import type * as application_ports from "../application/ports.js";
import type * as application_toolCommandService from "../application/toolCommandService.js";
import type * as application_toolQueryService from "../application/toolQueryService.js";
import type * as application_userCommandService from "../application/userCommandService.js";
import type * as application_userQueryService from "../application/userQueryService.js";
import type * as domain_automation from "../domain/automation.js";
import type * as domain_dates from "../domain/dates.js";
import type * as domain_errors from "../domain/errors.js";
import type * as domain_identity from "../domain/identity.js";
import type * as domain_ids from "../domain/ids.js";
import type * as domain_loanRules from "../domain/loanRules.js";
import type * as domain_notifications from "../domain/notifications.js";
import type * as domain_policies from "../domain/policies.js";
import type * as domain_types from "../domain/types.js";
import type * as domain_validation from "../domain/validation.js";
import type * as http from "../http.js";
import type * as integrations_canonicalRequest from "../integrations/canonicalRequest.js";
import type * as integrations_hmac from "../integrations/hmac.js";
import type * as integrations_inboundHttp from "../integrations/inboundHttp.js";
import type * as integrations_loanDispatch from "../integrations/loanDispatch.js";
import type * as integrations_webhookDelivery from "../integrations/webhookDelivery.js";
import type * as loans from "../loans.js";
import type * as tools from "../tools.js";
import type * as users from "../users.js";
import type * as validators from "../validators.js";
import type * as webhooks from "../webhooks.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "adapters/convex/auth": typeof adapters_convex_auth;
  "adapters/convex/automation": typeof adapters_convex_automation;
  "adapters/convex/composition": typeof adapters_convex_composition;
  "adapters/convex/loans": typeof adapters_convex_loans;
  "adapters/convex/scheduler": typeof adapters_convex_scheduler;
  "adapters/convex/tools": typeof adapters_convex_tools;
  "adapters/convex/users": typeof adapters_convex_users;
  "application/automationCommandService": typeof application_automationCommandService;
  "application/automationQueryService": typeof application_automationQueryService;
  "application/availability": typeof application_availability;
  "application/loanCommandService": typeof application_loanCommandService;
  "application/loanQueryService": typeof application_loanQueryService;
  "application/ports": typeof application_ports;
  "application/toolCommandService": typeof application_toolCommandService;
  "application/toolQueryService": typeof application_toolQueryService;
  "application/userCommandService": typeof application_userCommandService;
  "application/userQueryService": typeof application_userQueryService;
  "domain/automation": typeof domain_automation;
  "domain/dates": typeof domain_dates;
  "domain/errors": typeof domain_errors;
  "domain/identity": typeof domain_identity;
  "domain/ids": typeof domain_ids;
  "domain/loanRules": typeof domain_loanRules;
  "domain/notifications": typeof domain_notifications;
  "domain/policies": typeof domain_policies;
  "domain/types": typeof domain_types;
  "domain/validation": typeof domain_validation;
  http: typeof http;
  "integrations/canonicalRequest": typeof integrations_canonicalRequest;
  "integrations/hmac": typeof integrations_hmac;
  "integrations/inboundHttp": typeof integrations_inboundHttp;
  "integrations/loanDispatch": typeof integrations_loanDispatch;
  "integrations/webhookDelivery": typeof integrations_webhookDelivery;
  loans: typeof loans;
  tools: typeof tools;
  users: typeof users;
  validators: typeof validators;
  webhooks: typeof webhooks;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
