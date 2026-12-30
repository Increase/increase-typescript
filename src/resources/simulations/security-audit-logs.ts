// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as SecurityAuditLogsAPI from '../security-audit-logs';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class SecurityAuditLogs extends APIResource {
  /**
   * Simulate a [Security Audit Log](#security-audit-logs) in Sandbox, which are
   * otherwise not created in that environment. This creates a `changed_password`
   * audit log. It does not actually change any user's password.
   *
   * @example
   * ```ts
   * const securityAuditLog =
   *   await client.simulations.securityAuditLogs.create();
   * ```
   */
  create(options?: RequestOptions): APIPromise<SecurityAuditLogsAPI.SecurityAuditLog> {
    return this._client.post('/simulations/security_audit_logs', options);
  }
}
