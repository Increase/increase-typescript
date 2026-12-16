// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Page, type PageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class CheckTransfers extends APIResource {
  /**
   * Create a Check Transfer
   *
   * @example
   * ```ts
   * const checkTransfer = await client.checkTransfers.create({
   *   account_id: 'account_in71c4amph0vgo2qllky',
   *   amount: 1000,
   *   fulfillment_method: 'physical_check',
   *   source_account_number_id:
   *     'account_number_v18nkfqm6afpsrvy82b2',
   * });
   * ```
   */
  create(body: CheckTransferCreateParams, options?: RequestOptions): APIPromise<CheckTransfer> {
    return this._client.post('/check_transfers', { body, ...options });
  }

  /**
   * Retrieve a Check Transfer
   *
   * @example
   * ```ts
   * const checkTransfer = await client.checkTransfers.retrieve(
   *   'check_transfer_30b43acfu9vw8fyc4f5',
   * );
   * ```
   */
  retrieve(checkTransferID: string, options?: RequestOptions): APIPromise<CheckTransfer> {
    return this._client.get(path`/check_transfers/${checkTransferID}`, options);
  }

  /**
   * List Check Transfers
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const checkTransfer of client.checkTransfers.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: CheckTransferListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<CheckTransfersPage, CheckTransfer> {
    return this._client.getAPIList('/check_transfers', Page<CheckTransfer>, { query, ...options });
  }

  /**
   * Approve a Check Transfer
   *
   * @example
   * ```ts
   * const checkTransfer = await client.checkTransfers.approve(
   *   'check_transfer_30b43acfu9vw8fyc4f5',
   * );
   * ```
   */
  approve(checkTransferID: string, options?: RequestOptions): APIPromise<CheckTransfer> {
    return this._client.post(path`/check_transfers/${checkTransferID}/approve`, options);
  }

  /**
   * Cancel a Check Transfer with the `pending_approval` status. See
   * [Transfer Approvals](/documentation/transfer-approvals) for more information.
   *
   * @example
   * ```ts
   * const checkTransfer = await client.checkTransfers.cancel(
   *   'check_transfer_30b43acfu9vw8fyc4f5',
   * );
   * ```
   */
  cancel(checkTransferID: string, options?: RequestOptions): APIPromise<CheckTransfer> {
    return this._client.post(path`/check_transfers/${checkTransferID}/cancel`, options);
  }

  /**
   * Request a stop payment on a Check Transfer. This can be done any time before the
   * check is deposited. A stopped check cannot be deposited and the funds held by
   * the transfer's Pending Transaction are released back to the account's available
   * balance.
   *
   * @example
   * ```ts
   * const checkTransfer =
   *   await client.checkTransfers.stopPayment(
   *     'check_transfer_30b43acfu9vw8fyc4f5',
   *   );
   * ```
   */
  stopPayment(
    checkTransferID: string,
    body: CheckTransferStopPaymentParams,
    options?: RequestOptions,
  ): APIPromise<CheckTransfer> {
    return this._client.post(path`/check_transfers/${checkTransferID}/stop_payment`, { body, ...options });
  }
}

export type CheckTransfersPage = Page<CheckTransfer>;

/**
 * Check Transfers move funds from your Increase account by mailing a physical
 * check.
 */
export interface CheckTransfer {
  /**
   * The Check transfer's identifier.
   */
  id: string;

  /**
   * The identifier of the Account from which funds will be transferred.
   */
  account_id: string;

  /**
   * The account number printed on the check.
   */
  account_number: string;

  /**
   * The transfer amount in USD cents.
   */
  amount: number;

  /**
   * If your account requires approvals for transfers and the transfer was approved,
   * this will contain details of the approval.
   */
  approval: CheckTransfer.Approval | null;

  /**
   * If the Check Transfer was successfully deposited, this will contain the
   * identifier of the Inbound Check Deposit object with details of the deposit. The
   * Inbound Check Deposit object will have information about any associated
   * Transactions for this Check Transfer.
   */
  approved_inbound_check_deposit_id: string | null;

  /**
   * How the account's available balance should be checked.
   *
   * - `full` - The available balance of the account must be at least the amount of
   *   the check, and a Pending Transaction will be created for the full amount. This
   *   is the default behavior if `balance_check` is omitted.
   * - `none` - No balance check will performed when the check transfer is initiated.
   *   A zero-dollar Pending Transaction will be created. The balance will still be
   *   checked when the Inbound Check Deposit is created.
   */
  balance_check: 'full' | 'none' | null;

  /**
   * If your account requires approvals for transfers and the transfer was not
   * approved, this will contain details of the cancellation.
   */
  cancellation: CheckTransfer.Cancellation | null;

  /**
   * The check number printed on the check.
   */
  check_number: string;

  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which
   * the transfer was created.
   */
  created_at: string;

  /**
   * What object created the transfer, either via the API or the dashboard.
   */
  created_by: CheckTransfer.CreatedBy | null;

  /**
   * The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's
   * currency.
   *
   * - `USD` - US Dollar (USD)
   */
  currency: 'USD';

  /**
   * Whether Increase will print and mail the check or if you will do it yourself.
   *
   * - `physical_check` - Increase will print and mail a physical check.
   * - `third_party` - Increase will not print a check; you are responsible for
   *   printing and mailing a check with the provided account number, routing number,
   *   check number, and amount.
   */
  fulfillment_method: 'physical_check' | 'third_party';

  /**
   * The idempotency key you chose for this object. This value is unique across
   * Increase and is used to ensure that a request is only processed once. Learn more
   * about [idempotency](https://increase.com/documentation/idempotency-keys).
   */
  idempotency_key: string | null;

  /**
   * Once the check has been mailed, this will contain details about the shipment.
   * Only available when `fulfillment_method` is equal to `physical_check`.
   */
  mailing: CheckTransfer.Mailing | null;

  /**
   * The ID for the pending transaction representing the transfer. A pending
   * transaction is created when the transfer
   * [requires approval](https://increase.com/documentation/transfer-approvals#transfer-approvals)
   * by someone else in your organization.
   */
  pending_transaction_id: string | null;

  /**
   * Details relating to the physical check that Increase will print and mail. Will
   * be present if and only if `fulfillment_method` is equal to `physical_check`.
   */
  physical_check: CheckTransfer.PhysicalCheck | null;

  /**
   * If the check cannot be delivered and is returned to an Increase-managed return
   * address, this will contain additional details.
   */
  returned_to_sender: CheckTransfer.ReturnedToSender | null;

  /**
   * The routing number printed on the check.
   */
  routing_number: string;

  /**
   * The identifier of the Account Number from which to send the transfer and print
   * on the check.
   */
  source_account_number_id: string | null;

  /**
   * The lifecycle status of the transfer.
   *
   * - `pending_approval` - The transfer is awaiting approval.
   * - `canceled` - The transfer has been canceled.
   * - `pending_batch_completing` - The transfer is waiting for its Physical Check
   *   Batch to be completed.
   * - `pending_submission` - The transfer is pending submission.
   * - `pending_reviewing` - The transfer is pending review by Increase.
   * - `requires_attention` - The transfer requires attention from an Increase
   *   operator.
   * - `rejected` - The transfer has been rejected.
   * - `pending_mailing` - The check is queued for mailing.
   * - `mailed` - The check has been mailed.
   * - `deposited` - The check has been deposited.
   * - `stopped` - A stop-payment was requested for this check.
   * - `returned` - The transfer has been returned.
   */
  status:
    | 'pending_approval'
    | 'canceled'
    | 'pending_batch_completing'
    | 'pending_submission'
    | 'pending_reviewing'
    | 'requires_attention'
    | 'rejected'
    | 'pending_mailing'
    | 'mailed'
    | 'deposited'
    | 'stopped'
    | 'returned';

  /**
   * After a stop-payment is requested on the check, this will contain supplemental
   * details.
   */
  stop_payment_request: CheckTransfer.StopPaymentRequest | null;

  /**
   * Once the check has been submitted to our printer, this will contain details
   * about the submission. Only available when `fulfillment_method` is equal to
   * `physical_check`.
   */
  submission: CheckTransfer.Submission | null;

  /**
   * Details relating to the custom fulfillment you will perform. Will be present if
   * and only if `fulfillment_method` is equal to `third_party`.
   */
  third_party: CheckTransfer.ThirdParty | null;

  /**
   * A constant representing the object's type. For this resource it will always be
   * `check_transfer`.
   */
  type: 'check_transfer';

  /**
   * If set, the check will be valid on or before this date. After this date, the
   * check transfer will be automatically stopped and deposits will not be accepted.
   * For checks printed by Increase, this date is included on the check as its
   * expiration.
   */
  valid_until_date: string | null;

  [k: string]: unknown;
}

export namespace CheckTransfer {
  /**
   * If your account requires approvals for transfers and the transfer was approved,
   * this will contain details of the approval.
   */
  export interface Approval {
    /**
     * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which
     * the transfer was approved.
     */
    approved_at: string;

    /**
     * If the Transfer was approved by a user in the dashboard, the email address of
     * that user.
     */
    approved_by: string | null;
  }

  /**
   * If your account requires approvals for transfers and the transfer was not
   * approved, this will contain details of the cancellation.
   */
  export interface Cancellation {
    /**
     * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which
     * the Transfer was canceled.
     */
    canceled_at: string;

    /**
     * If the Transfer was canceled by a user in the dashboard, the email address of
     * that user.
     */
    canceled_by: string | null;
  }

  /**
   * What object created the transfer, either via the API or the dashboard.
   */
  export interface CreatedBy {
    /**
     * The type of object that created this transfer.
     *
     * - `api_key` - An API key. Details will be under the `api_key` object.
     * - `oauth_application` - An OAuth application you connected to Increase. Details
     *   will be under the `oauth_application` object.
     * - `user` - A User in the Increase dashboard. Details will be under the `user`
     *   object.
     */
    category: 'api_key' | 'oauth_application' | 'user';

    /**
     * If present, details about the API key that created the transfer.
     */
    api_key?: CreatedBy.APIKey | null;

    /**
     * If present, details about the OAuth Application that created the transfer.
     */
    oauth_application?: CreatedBy.OAuthApplication | null;

    /**
     * If present, details about the User that created the transfer.
     */
    user?: CreatedBy.User | null;
  }

  export namespace CreatedBy {
    /**
     * If present, details about the API key that created the transfer.
     */
    export interface APIKey {
      /**
       * The description set for the API key when it was created.
       */
      description: string | null;
    }

    /**
     * If present, details about the OAuth Application that created the transfer.
     */
    export interface OAuthApplication {
      /**
       * The name of the OAuth Application.
       */
      name: string;
    }

    /**
     * If present, details about the User that created the transfer.
     */
    export interface User {
      /**
       * The email address of the User.
       */
      email: string;
    }
  }

  /**
   * Once the check has been mailed, this will contain details about the shipment.
   * Only available when `fulfillment_method` is equal to `physical_check`.
   */
  export interface Mailing {
    /**
     * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which
     * the check was mailed.
     */
    mailed_at: string;

    [k: string]: unknown;
  }

  /**
   * Details relating to the physical check that Increase will print and mail. Will
   * be present if and only if `fulfillment_method` is equal to `physical_check`.
   */
  export interface PhysicalCheck {
    /**
     * The ID of the file for the check attachment.
     */
    attachment_file_id: string | null;

    /**
     * The ID of the file for the check voucher image.
     */
    check_voucher_image_file_id: string | null;

    /**
     * Details for where Increase will mail the check.
     */
    mailing_address: PhysicalCheck.MailingAddress;

    /**
     * The descriptor that will be printed on the memo field on the check.
     */
    memo: string | null;

    /**
     * The descriptor that will be printed on the letter included with the check.
     */
    note: string | null;

    /**
     * Identifies who the check is payable to. Each element represents a line. The
     * lines are printed in the Pay to the Order Of section of the check.
     */
    payee: Array<PhysicalCheck.Payee>;

    /**
     * Identifies who is paying the check. Each element represents a line. The lines
     * are printed in the top-left corner of the check.
     */
    payer: Array<PhysicalCheck.Payer>;

    /**
     * The identifier of the Physical Check Batch that this check is a part of.
     */
    physical_check_batch_id: string | null;

    /**
     * The return address to be printed on the check.
     */
    return_address: PhysicalCheck.ReturnAddress;

    /**
     * A custom name printed above the Increase-managed return address.
     */
    return_address_name: string | null;

    /**
     * The shipping method for the check.
     *
     * - `usps_first_class` - USPS First Class
     * - `fedex_overnight` - FedEx Overnight
     */
    shipping_method: 'usps_first_class' | 'fedex_overnight';

    /**
     * The signature that will appear on the check.
     */
    signature: PhysicalCheck.Signature;

    /**
     * Tracking updates relating to the physical check's delivery. Sorted by
     * `created_at` in ascending order.
     */
    tracking_updates: Array<PhysicalCheck.TrackingUpdate>;

    [k: string]: unknown;
  }

  export namespace PhysicalCheck {
    /**
     * Details for where Increase will mail the check.
     */
    export interface MailingAddress {
      /**
       * The city of the check's destination.
       */
      city: string;

      /**
       * The street address of the check's destination.
       */
      line1: string;

      /**
       * The second line of the address of the check's destination.
       */
      line2: string | null;

      /**
       * The name component of the check's mailing address.
       */
      name: string;

      /**
       * The phone number to be used in case of delivery issues at the check's mailing
       * address. Only used for FedEx overnight shipping.
       */
      phone: string | null;

      /**
       * The postal code of the check's destination.
       */
      postal_code: string;

      /**
       * The state of the check's destination.
       */
      state: string;
    }

    export interface Payee {
      /**
       * The contents of the line.
       */
      contents: string;
    }

    export interface Payer {
      /**
       * The contents of the line.
       */
      contents: string;
    }

    /**
     * The return address to be printed on the check.
     */
    export interface ReturnAddress {
      /**
       * The city of the return address.
       */
      city: string;

      /**
       * The first line of the return address.
       */
      line1: string;

      /**
       * The second line of the return address.
       */
      line2: string | null;

      /**
       * The name component of the check's return address.
       */
      name: string;

      /**
       * The shipper's phone number to be used in case of delivery issues. Only used for
       * FedEx overnight shipping.
       */
      phone: string | null;

      /**
       * The postal code of the return address.
       */
      postal_code: string;

      /**
       * The state of the return address.
       */
      state: string;
    }

    /**
     * The signature that will appear on the check.
     */
    export interface Signature {
      /**
       * The ID of a File containing a PNG of the signature.
       */
      image_file_id: string | null;

      /**
       * The text that will appear as the signature on the check in cursive font.
       */
      text: string | null;
    }

    export interface TrackingUpdate {
      /**
       * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the
       * carrier expects the check to be delivered.
       */
      carrier_estimated_delivery_at: string | null;

      /**
       * The type of tracking event.
       *
       * - `in_transit` - The check is in transit.
       * - `processed_for_delivery` - The check has been processed for delivery.
       * - `delivered` - The check has been delivered. Note that some couriers track
       *   delivery status based on driver location data rather than an explicit scan.
       *   While uncommon, a single check may have more than one delivered event.
       * - `delivery_issue` - There is an issue preventing delivery. The delivery will be
       *   attempted again if possible. If the issue cannot be resolved, the check will
       *   be rerouted to the return address.
       * - `returning_to_sender` - The check has been rerouted to the return address.
       * - `returned_to_sender` - The check has been delivered to the return address.
       */
      category:
        | 'in_transit'
        | 'processed_for_delivery'
        | 'delivered'
        | 'delivery_issue'
        | 'returning_to_sender'
        | 'returned_to_sender';

      /**
       * The ISO 3166-1 alpha-2 country code for the country where the event took place.
       */
      country: string;

      /**
       * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which
       * the tracking event took place.
       */
      created_at: string;

      /**
       * The postal code where the event took place.
       */
      postal_code: string;
    }
  }

  /**
   * If the check cannot be delivered and is returned to an Increase-managed return
   * address, this will contain additional details.
   */
  export interface ReturnedToSender {
    /**
     * A scan of the returned check and its envelope. Occasionally, this will include
     * information related to a forwarding address or alternate instructions to process
     * the payment.
     */
    scan_file_id: string;
  }

  /**
   * After a stop-payment is requested on the check, this will contain supplemental
   * details.
   */
  export interface StopPaymentRequest {
    /**
     * The reason why this transfer was stopped.
     *
     * - `mail_delivery_failed` - The check could not be delivered.
     * - `rejected_by_increase` - The check was canceled by an Increase operator who
     *   will provide details out-of-band.
     * - `not_authorized` - The check was not authorized.
     * - `valid_until_date_passed` - The check was stopped for `valid_until_date` being
     *   in the past.
     * - `unknown` - The check was stopped for another reason.
     */
    reason:
      | 'mail_delivery_failed'
      | 'rejected_by_increase'
      | 'not_authorized'
      | 'valid_until_date_passed'
      | 'unknown';

    /**
     * The time the stop-payment was requested.
     */
    requested_at: string;

    /**
     * The ID of the check transfer that was stopped.
     */
    transfer_id: string;

    /**
     * A constant representing the object's type. For this resource it will always be
     * `check_transfer_stop_payment_request`.
     */
    type: 'check_transfer_stop_payment_request';

    [k: string]: unknown;
  }

  /**
   * Once the check has been submitted to our printer, this will contain details
   * about the submission. Only available when `fulfillment_method` is equal to
   * `physical_check`.
   */
  export interface Submission {
    /**
     * The ID of the file corresponding to an image of the check that was mailed, if
     * available.
     */
    preview_file_id: string | null;

    /**
     * The address we submitted to the printer. This is what is physically printed on
     * the check.
     */
    submitted_address: Submission.SubmittedAddress;

    /**
     * When this check was submitted to our check printer.
     */
    submitted_at: string;

    /**
     * The tracking number for the check shipment.
     */
    tracking_number: string | null;

    [k: string]: unknown;
  }

  export namespace Submission {
    /**
     * The address we submitted to the printer. This is what is physically printed on
     * the check.
     */
    export interface SubmittedAddress {
      /**
       * The submitted address city.
       */
      city: string;

      /**
       * The submitted address line 1.
       */
      line1: string;

      /**
       * The submitted address line 2.
       */
      line2: string | null;

      /**
       * The submitted recipient name.
       */
      recipient_name: string;

      /**
       * The submitted address state.
       */
      state: string;

      /**
       * The submitted address zip.
       */
      zip: string;
    }
  }

  /**
   * Details relating to the custom fulfillment you will perform. Will be present if
   * and only if `fulfillment_method` is equal to `third_party`.
   */
  export interface ThirdParty {
    /**
     * The name that you will print on the check.
     */
    recipient_name: string | null;

    [k: string]: unknown;
  }
}

export interface CheckTransferCreateParams {
  /**
   * The identifier for the account that will send the transfer.
   */
  account_id: string;

  /**
   * The transfer amount in USD cents.
   */
  amount: number;

  /**
   * Whether Increase will print and mail the check or if you will do it yourself.
   *
   * - `physical_check` - Increase will print and mail a physical check.
   * - `third_party` - Increase will not print a check; you are responsible for
   *   printing and mailing a check with the provided account number, routing number,
   *   check number, and amount.
   */
  fulfillment_method: 'physical_check' | 'third_party';

  /**
   * The identifier of the Account Number from which to send the transfer and print
   * on the check.
   */
  source_account_number_id: string;

  /**
   * How the account's available balance should be checked. If omitted, the default
   * behavior is `balance_check: full`.
   *
   * - `full` - The available balance of the account must be at least the amount of
   *   the check, and a Pending Transaction will be created for the full amount. This
   *   is the default behavior if `balance_check` is omitted.
   * - `none` - No balance check will performed when the check transfer is initiated.
   *   A zero-dollar Pending Transaction will be created. The balance will still be
   *   checked when the Inbound Check Deposit is created.
   */
  balance_check?: 'full' | 'none';

  /**
   * The check number Increase should use for the check. This should not contain
   * leading zeroes and must be unique across the `source_account_number`. If this is
   * omitted, Increase will generate a check number for you.
   */
  check_number?: string;

  /**
   * Details relating to the physical check that Increase will print and mail. This
   * is required if `fulfillment_method` is equal to `physical_check`. It must not be
   * included if any other `fulfillment_method` is provided.
   */
  physical_check?: CheckTransferCreateParams.PhysicalCheck;

  /**
   * Whether the transfer requires explicit approval via the dashboard or API.
   */
  require_approval?: boolean;

  /**
   * Details relating to the custom fulfillment you will perform. This is required if
   * `fulfillment_method` is equal to `third_party`. It must not be included if any
   * other `fulfillment_method` is provided.
   */
  third_party?: CheckTransferCreateParams.ThirdParty;

  /**
   * If provided, the check will be valid on or before this date. After this date,
   * the check transfer will be automatically stopped and deposits will not be
   * accepted. For checks printed by Increase, this date is included on the check as
   * its expiration.
   */
  valid_until_date?: string;

  [k: string]: unknown;
}

export namespace CheckTransferCreateParams {
  /**
   * Details relating to the physical check that Increase will print and mail. This
   * is required if `fulfillment_method` is equal to `physical_check`. It must not be
   * included if any other `fulfillment_method` is provided.
   */
  export interface PhysicalCheck {
    /**
     * Details for where Increase will mail the check. When `physical_check_batch_id`
     * is set, the address must match the Physical Check Batch.
     */
    mailing_address: PhysicalCheck.MailingAddress;

    /**
     * The descriptor that will be printed on the memo field on the check.
     */
    memo: string;

    /**
     * Identifies who the check is payable to. Each element represents a line. The
     * lines are printed in the Pay to the Order Of section of the check. Up to 4 lines
     * can be provided.
     */
    payee: Array<PhysicalCheck.Payee>;

    /**
     * Identifies who is paying the check. Each element represents a line. The lines
     * are printed in the top-left corner of the check. Up to 4 lines can be provided.
     */
    payer: Array<PhysicalCheck.Payer>;

    /**
     * The ID of a File to be attached to the check. This must have
     * `purpose: check_attachment`. For details on pricing and restrictions, see
     * https://increase.com/documentation/originating-checks#printing-checks .
     */
    attachment_file_id?: string;

    /**
     * The ID of a File to be used as the check voucher image. This must have
     * `purpose: check_voucher_image`. For details on pricing and restrictions, see
     * https://increase.com/documentation/originating-checks#printing-checks .
     */
    check_voucher_image_file_id?: string;

    /**
     * A few paragraphs of text printed on the letter included with the check. It can
     * contain at most 22 lines. Paragraphs will wrap at about 120 characters, but
     * depending on your exact message, it might be slightly more or slightly less.
     */
    note?: string;

    /**
     * The identifier of the Physical Check Batch to mail this check as a part of.
     */
    physical_check_batch_id?: string;

    /**
     * Details for where the courier will return the check to if it is unable to be
     * delivered. Defaults to an Increase-owned address that will mark checks as
     * delivery failed and shred them.
     */
    return_address?: PhysicalCheck.ReturnAddress;

    /**
     * A custom name to print above the default return address. Cannot be provided
     * together with `return_address`.
     */
    return_address_name?: string;

    /**
     * How to ship the check. For details on pricing, timing, and restrictions, see
     * https://increase.com/documentation/originating-checks#printing-checks .
     *
     * - `usps_first_class` - USPS First Class
     * - `fedex_overnight` - FedEx Overnight
     */
    shipping_method?: 'usps_first_class' | 'fedex_overnight';

    /**
     * The signature that will appear on the check. If not provided, the check will be
     * printed with 'No Signature Required'. At most one of `text` and `image_file_id`
     * may be provided.
     */
    signature?: PhysicalCheck.Signature;

    [k: string]: unknown;
  }

  export namespace PhysicalCheck {
    /**
     * Details for where Increase will mail the check. When `physical_check_batch_id`
     * is set, the address must match the Physical Check Batch.
     */
    export interface MailingAddress {
      /**
       * The city component of the check's destination address.
       */
      city: string;

      /**
       * The first line of the address component of the check's destination address.
       */
      line1: string;

      /**
       * The name component of the check's destination address.
       */
      name: string;

      /**
       * The postal code component of the check's destination address.
       */
      postal_code: string;

      /**
       * The US state component of the check's destination address.
       */
      state: string;

      /**
       * The second line of the address component of the check's destination address.
       */
      line2?: string;

      /**
       * The phone number to associate with the check's destination address. The phone
       * number is only used when `shipping_method` is `fedex_overnight` and will be
       * supplied to FedEx to be used in case of delivery issues.
       */
      phone?: string;
    }

    export interface Payee {
      /**
       * The contents of the line. The content will not wrap.
       */
      contents: string;
    }

    export interface Payer {
      /**
       * The contents of the line. The content will not wrap.
       */
      contents: string;
    }

    /**
     * Details for where the courier will return the check to if it is unable to be
     * delivered. Defaults to an Increase-owned address that will mark checks as
     * delivery failed and shred them.
     */
    export interface ReturnAddress {
      /**
       * The city of the return address.
       */
      city: string;

      /**
       * The first line of the return address.
       */
      line1: string;

      /**
       * The name of the return address.
       */
      name: string;

      /**
       * The postal code of the return address.
       */
      postal_code: string;

      /**
       * The US state of the return address.
       */
      state: string;

      /**
       * The second line of the return address.
       */
      line2?: string;

      /**
       * The phone number to associate with the shipper. The phone number is only used
       * when `shipping_method` is `fedex_overnight` and will be supplied to FedEx to be
       * used in case of delivery issues.
       */
      phone?: string;
    }

    /**
     * The signature that will appear on the check. If not provided, the check will be
     * printed with 'No Signature Required'. At most one of `text` and `image_file_id`
     * may be provided.
     */
    export interface Signature {
      /**
       * The ID of a File containing a PNG of the signature. This must have
       * `purpose: check_signature` and be a 1320x120 pixel PNG.
       */
      image_file_id?: string;

      /**
       * The text that will appear as the signature on the check in cursive font.
       */
      text?: string;
    }
  }

  /**
   * Details relating to the custom fulfillment you will perform. This is required if
   * `fulfillment_method` is equal to `third_party`. It must not be included if any
   * other `fulfillment_method` is provided.
   */
  export interface ThirdParty {
    /**
     * The pay-to name you will print on the check. If provided, this is used for
     * [Positive Pay](/documentation/positive-pay). If this is omitted, Increase will
     * be unable to validate the payee name when the check is deposited.
     */
    recipient_name?: string;

    [k: string]: unknown;
  }
}

export interface CheckTransferListParams extends PageParams {
  /**
   * Filter Check Transfers to those that originated from the specified Account.
   */
  account_id?: string;

  created_at?: CheckTransferListParams.CreatedAt;

  /**
   * Filter records to the one with the specified `idempotency_key` you chose for
   * that object. This value is unique across Increase and is used to ensure that a
   * request is only processed once. Learn more about
   * [idempotency](https://increase.com/documentation/idempotency-keys).
   */
  idempotency_key?: string;

  status?: CheckTransferListParams.Status;
}

export namespace CheckTransferListParams {
  export interface CreatedAt {
    /**
     * Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)
     * timestamp.
     */
    after?: string;

    /**
     * Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)
     * timestamp.
     */
    before?: string;

    /**
     * Return results on or after this
     * [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.
     */
    on_or_after?: string;

    /**
     * Return results on or before this
     * [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.
     */
    on_or_before?: string;
  }

  export interface Status {
    /**
     * Filter Check Transfers to those that have the specified status. For GET
     * requests, this should be encoded as a comma-delimited string, such as
     * `?in=one,two,three`.
     */
    in?: Array<
      | 'pending_approval'
      | 'canceled'
      | 'pending_submission'
      | 'pending_reviewing'
      | 'requires_attention'
      | 'rejected'
      | 'pending_mailing'
      | 'mailed'
      | 'deposited'
      | 'stopped'
      | 'returned'
    >;
  }
}

export interface CheckTransferStopPaymentParams {
  /**
   * The reason why this transfer should be stopped.
   *
   * - `mail_delivery_failed` - The check could not be delivered.
   * - `not_authorized` - The check was not authorized.
   * - `valid_until_date_passed` - The check was stopped for `valid_until_date` being
   *   in the past.
   * - `unknown` - The check was stopped for another reason.
   */
  reason?: 'mail_delivery_failed' | 'not_authorized' | 'valid_until_date_passed' | 'unknown';
}

export declare namespace CheckTransfers {
  export {
    type CheckTransfer as CheckTransfer,
    type CheckTransfersPage as CheckTransfersPage,
    type CheckTransferCreateParams as CheckTransferCreateParams,
    type CheckTransferListParams as CheckTransferListParams,
    type CheckTransferStopPaymentParams as CheckTransferStopPaymentParams,
  };
}
