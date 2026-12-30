// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Page, type PageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Cards extends APIResource {
  /**
   * Create a Card
   *
   * @example
   * ```ts
   * const card = await client.cards.create({
   *   account_id: 'account_in71c4amph0vgo2qllky',
   * });
   * ```
   */
  create(body: CardCreateParams, options?: RequestOptions): APIPromise<Card> {
    return this._client.post('/cards', { body, ...options });
  }

  /**
   * Retrieve a Card
   *
   * @example
   * ```ts
   * const card = await client.cards.retrieve(
   *   'card_oubs0hwk5rn6knuecxg2',
   * );
   * ```
   */
  retrieve(cardID: string, options?: RequestOptions): APIPromise<Card> {
    return this._client.get(path`/cards/${cardID}`, options);
  }

  /**
   * Update a Card
   *
   * @example
   * ```ts
   * const card = await client.cards.update(
   *   'card_oubs0hwk5rn6knuecxg2',
   * );
   * ```
   */
  update(cardID: string, body: CardUpdateParams, options?: RequestOptions): APIPromise<Card> {
    return this._client.patch(path`/cards/${cardID}`, { body, ...options });
  }

  /**
   * List Cards
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const card of client.cards.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: CardListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<CardsPage, Card> {
    return this._client.getAPIList('/cards', Page<Card>, { query, ...options });
  }

  /**
   * Create an iframe URL for a Card to display the card details. More details about
   * styling and usage can be found in the
   * [documentation](/documentation/embedded-card-component).
   *
   * @example
   * ```ts
   * const cardIframeURL =
   *   await client.cards.createDetailsIframe(
   *     'card_oubs0hwk5rn6knuecxg2',
   *   );
   * ```
   */
  createDetailsIframe(
    cardID: string,
    body: CardCreateDetailsIframeParams,
    options?: RequestOptions,
  ): APIPromise<CardIframeURL> {
    return this._client.post(path`/cards/${cardID}/create_details_iframe`, { body, ...options });
  }

  /**
   * Create a short-lived token that authorizes
   * [Card Elements](/documentation/card-elements) to render the details of a Card in
   * your frontend. Mint the token on your server and pass it to the browser; the
   * token is valid for one hour and is scoped to a single Card.
   *
   * @example
   * ```ts
   * const cardDetailsToken =
   *   await client.cards.createDetailsToken(
   *     'card_oubs0hwk5rn6knuecxg2',
   *   );
   * ```
   */
  createDetailsToken(cardID: string, options?: RequestOptions): APIPromise<CardDetailsToken> {
    return this._client.post(path`/cards/${cardID}/create_details_token`, options);
  }

  /**
   * Sensitive details for a Card include the primary account number, expiration,
   * card verification code, and PIN.
   *
   * @example
   * ```ts
   * const cardDetails = await client.cards.details(
   *   'card_oubs0hwk5rn6knuecxg2',
   * );
   * ```
   */
  details(cardID: string, options?: RequestOptions): APIPromise<CardDetails> {
    return this._client.get(path`/cards/${cardID}/details`, options);
  }

  /**
   * Renew a Card in place. The Card keeps its identifier, card number, PIN, and
   * Physical Cards, and receives a new expiration date in the current month four
   * years from now along with a new verification code, which the Card's details will
   * return afterwards. Physical Cards that have already shipped keep working until
   * they are canceled.
   *
   * @example
   * ```ts
   * const card = await client.cards.renew(
   *   'card_oubs0hwk5rn6knuecxg2',
   * );
   * ```
   */
  renew(cardID: string, options?: RequestOptions): APIPromise<Card> {
    return this._client.post(path`/cards/${cardID}/renew`, options);
  }

  /**
   * Set a Card's PIN from a PIN that was encrypted in your end user's browser, so
   * that the plaintext PIN never passes through your systems. Use the
   * [Card PIN encryption library](/documentation/card-pin-encryption) to produce the
   * `encrypted_pin`, passing it the identifier of this Card. Each `encrypted_pin`
   * can only be submitted once, can only be used with the Card it was encrypted for,
   * and expires 15 minutes after it is created. This returns the Card rather than
   * its details, so that the PIN is not sent back to you.
   *
   * @example
   * ```ts
   * const card = await client.cards.updateEncryptedPin(
   *   'card_oubs0hwk5rn6knuecxg2',
   *   { encrypted_pin: 'gV6PRtNPz0DTU0PPQrPnPQ==' },
   * );
   * ```
   */
  updateEncryptedPin(
    cardID: string,
    body: CardUpdateEncryptedPinParams,
    options?: RequestOptions,
  ): APIPromise<Card> {
    return this._client.post(path`/cards/${cardID}/update_encrypted_pin`, { body, ...options });
  }

  /**
   * This endpoint is deprecated. Use
   * [Update a Card's PIN from an encrypted PIN](/documentation/api/cards#update-a-card-s-pin-from-an-encrypted-pin)
   * instead, which accepts a PIN encrypted in your end user's browser with the
   * [Card PIN encryption library](/documentation/card-pin-encryption), so the
   * plaintext PIN never passes through your systems.
   *
   * @example
   * ```ts
   * const cardDetails = await client.cards.updatePin(
   *   'card_oubs0hwk5rn6knuecxg2',
   *   { pin: '1234' },
   * );
   * ```
   */
  updatePin(cardID: string, body: CardUpdatePinParams, options?: RequestOptions): APIPromise<CardDetails> {
    return this._client.post(path`/cards/${cardID}/update_pin`, { body, ...options });
  }
}

export type CardsPage = Page<Card>;

/**
 * Cards may operate on credit, debit, or prepaid BINs. They’ll immediately work
 * for online purchases after you create them. All cards work on a good funds
 * model, and maintain a maximum limit of 100% of the Account’s available balance
 * at the time of transaction. Funds are deducted from the Account upon transaction
 * settlement. For more information, see our guide on
 * [managing cards](https://increase.com/documentation/managing-cards).
 */
export interface Card {
  /**
   * The card identifier.
   */
  id: string;

  /**
   * The identifier for the account this card belongs to.
   */
  account_id: string;

  /**
   * Controls that restrict how this card can be used.
   */
  authorization_controls: Card.AuthorizationControls | null;

  /**
   * The Card's billing address.
   */
  billing_address: Card.BillingAddress;

  /**
   * The Bank Identification Number (BIN) of the Card.
   */
  bin: string;

  /**
   * Details about the specific type of card program the Card was created with.
   */
  card_program: Card.CardProgram;

  /**
   * The name of the cardholder. Used to respond to Account Name Inquiry requests
   * from acquirers in Card Validations.
   */
  cardholder_name: Card.CardholderName | null;

  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which
   * the Card was created.
   */
  created_at: string;

  /**
   * The card's description for display purposes.
   */
  description: string | null;

  /**
   * The contact information used in the two-factor steps for digital wallet card
   * creation. At least one field must be present to complete the digital wallet
   * steps.
   */
  digital_wallet: Card.DigitalWallet | null;

  /**
   * The identifier for the entity associated with this card.
   */
  entity_id: string | null;

  /**
   * The month the card expires in M format (e.g., August is 8).
   */
  expiration_month: number;

  /**
   * The year the card expires in YYYY format (e.g., 2025).
   */
  expiration_year: number;

  /**
   * The idempotency key you chose for this object. This value is unique across
   * Increase and is used to ensure that a request is only processed once. Learn more
   * about [idempotency](https://increase.com/documentation/idempotency-keys).
   */
  idempotency_key: string | null;

  /**
   * The last 4 digits of the Card's Primary Account Number.
   */
  last4: string;

  /**
   * Completed renewals of this Card, sorted by `renewed_at` in ascending order. Each
   * renewal records the expiration date the Card had before it was renewed.
   */
  renewals: Array<Card.Renewal>;

  /**
   * Details about the Card this Card replaces, if it was created as a replacement.
   */
  replacement_for: Card.ReplacementFor | null;

  /**
   * This indicates if payments can be made with the card.
   *
   * - `active` - The card is active.
   * - `disabled` - The card is temporarily disabled.
   * - `canceled` - The card is permanently canceled.
   */
  status: 'active' | 'disabled' | 'canceled';

  /**
   * A constant representing the object's type. For this resource it will always be
   * `card`.
   */
  type: 'card';

  [k: string]: unknown;
}

export namespace Card {
  /**
   * Controls that restrict how this card can be used.
   */
  export interface AuthorizationControls {
    /**
     * Restricts which Merchant Acceptor IDs are allowed or blocked for authorizations
     * on this card.
     */
    merchant_acceptor_identifier: AuthorizationControls.MerchantAcceptorIdentifier | null;

    /**
     * Restricts which Merchant Category Codes are allowed or blocked for
     * authorizations on this card.
     */
    merchant_category_code: AuthorizationControls.MerchantCategoryCode | null;

    /**
     * Restricts which merchant countries are allowed or blocked for authorizations on
     * this card.
     */
    merchant_country: AuthorizationControls.MerchantCountry | null;

    /**
     * Controls how many times this card can be used.
     */
    usage: AuthorizationControls.Usage | null;

    [k: string]: unknown;
  }

  export namespace AuthorizationControls {
    /**
     * Restricts which Merchant Acceptor IDs are allowed or blocked for authorizations
     * on this card.
     */
    export interface MerchantAcceptorIdentifier {
      /**
       * The Merchant Acceptor IDs that are allowed for authorizations on this card.
       */
      allowed: Array<MerchantAcceptorIdentifier.Allowed> | null;

      /**
       * The Merchant Acceptor IDs that are blocked for authorizations on this card.
       */
      blocked: Array<MerchantAcceptorIdentifier.Blocked> | null;
    }

    export namespace MerchantAcceptorIdentifier {
      export interface Allowed {
        /**
         * The Merchant Acceptor ID.
         */
        identifier: string;
      }

      export interface Blocked {
        /**
         * The Merchant Acceptor ID.
         */
        identifier: string;
      }
    }

    /**
     * Restricts which Merchant Category Codes are allowed or blocked for
     * authorizations on this card.
     */
    export interface MerchantCategoryCode {
      /**
       * The Merchant Category Codes that are allowed for authorizations on this card.
       */
      allowed: Array<MerchantCategoryCode.Allowed> | null;

      /**
       * The Merchant Category Codes that are blocked for authorizations on this card.
       */
      blocked: Array<MerchantCategoryCode.Blocked> | null;
    }

    export namespace MerchantCategoryCode {
      export interface Allowed {
        /**
         * The Merchant Category Code (MCC).
         */
        code: string;
      }

      export interface Blocked {
        /**
         * The Merchant Category Code (MCC).
         */
        code: string;
      }
    }

    /**
     * Restricts which merchant countries are allowed or blocked for authorizations on
     * this card.
     */
    export interface MerchantCountry {
      /**
       * The merchant countries that are allowed for authorizations on this card.
       */
      allowed: Array<MerchantCountry.Allowed> | null;

      /**
       * The merchant countries that are blocked for authorizations on this card.
       */
      blocked: Array<MerchantCountry.Blocked> | null;
    }

    export namespace MerchantCountry {
      export interface Allowed {
        /**
         * The ISO 3166-1 alpha-2 country code.
         */
        country: string;
      }

      export interface Blocked {
        /**
         * The ISO 3166-1 alpha-2 country code.
         */
        country: string;
      }
    }

    /**
     * Controls how many times this card can be used.
     */
    export interface Usage {
      /**
       * Whether the card is for a single use or multiple uses.
       *
       * - `single_use` - The card can only be used for a single authorization.
       * - `multi_use` - The card can be used for multiple authorizations.
       */
      category: 'single_use' | 'multi_use';

      /**
       * Controls for multi-use cards. Required if and only if `category` is `multi_use`.
       */
      multi_use: Usage.MultiUse | null;

      /**
       * Controls for single-use cards. Required if and only if `category` is
       * `single_use`.
       */
      single_use: Usage.SingleUse | null;
    }

    export namespace Usage {
      /**
       * Controls for multi-use cards. Required if and only if `category` is `multi_use`.
       */
      export interface MultiUse {
        /**
         * Spending limits for this card. The most restrictive limit applies if multiple
         * limits match.
         */
        spending_limits: Array<MultiUse.SpendingLimit> | null;
      }

      export namespace MultiUse {
        export interface SpendingLimit {
          /**
           * The interval at which the spending limit is enforced.
           *
           * - `all_time` - The spending limit applies over the lifetime of the card.
           * - `per_transaction` - The spending limit applies per transaction.
           * - `per_day` - The spending limit applies per day. Resets nightly at midnight
           *   UTC.
           * - `per_week` - The spending limit applies per week. Resets weekly on Mondays at
           *   midnight UTC.
           * - `per_month` - The spending limit applies per month. Resets on the first of the
           *   month, midnight UTC.
           */
          interval: 'all_time' | 'per_transaction' | 'per_day' | 'per_week' | 'per_month';

          /**
           * The Merchant Category Codes (MCCs) this spending limit applies to. If not set,
           * the limit applies to all transactions.
           */
          merchant_category_codes: Array<SpendingLimit.MerchantCategoryCode> | null;

          /**
           * The maximum settlement amount permitted in the given interval.
           */
          settlement_amount: number;
        }

        export namespace SpendingLimit {
          export interface MerchantCategoryCode {
            /**
             * The Merchant Category Code (MCC).
             */
            code: string;
          }
        }
      }

      /**
       * Controls for single-use cards. Required if and only if `category` is
       * `single_use`.
       */
      export interface SingleUse {
        /**
         * The settlement amount constraint for this single-use card.
         */
        settlement_amount: SingleUse.SettlementAmount;
      }

      export namespace SingleUse {
        /**
         * The settlement amount constraint for this single-use card.
         */
        export interface SettlementAmount {
          /**
           * The operator used to compare the settlement amount.
           *
           * - `equals` - The settlement amount must be exactly the specified value.
           * - `less_than_or_equals` - The settlement amount must be less than or equal to
           *   the specified value.
           */
          comparison: 'equals' | 'less_than_or_equals';

          /**
           * The settlement amount value.
           */
          value: number;
        }
      }
    }
  }

  /**
   * The Card's billing address.
   */
  export interface BillingAddress {
    /**
     * The city of the billing address.
     */
    city: string | null;

    /**
     * The first line of the billing address.
     */
    line1: string | null;

    /**
     * The second line of the billing address.
     */
    line2: string | null;

    /**
     * The postal code of the billing address.
     */
    postal_code: string | null;

    /**
     * The US state of the billing address.
     */
    state: string | null;
  }

  /**
   * Details about the specific type of card program the Card was created with.
   */
  export interface CardProgram {
    /**
     * Details for a Commercial Choice Omni card. Present if and only if `program_type`
     * is equal to `commercial_choice_omni`.
     */
    commercial_choice_omni: CardProgram.CommercialChoiceOmni | null;

    /**
     * Details for a fleet card. Present if and only if `program_type` is equal to
     * `fleet`.
     */
    fleet: CardProgram.Fleet | null;

    /**
     * The type of card.
     *
     * - `corporate_credit` - A corporate credit card.
     * - `corporate_prepaid` - A corporate prepaid card.
     * - `business_credit` - A business credit card.
     * - `business_debit` - A business debit card.
     * - `consumer_credit` - A consumer credit card.
     * - `consumer_debit` - A consumer debit card.
     * - `workplace_benefits_prepaid` - A prepaid card for workplace benefits
     *   (FSA/HRA).
     * - `fleet` - A fleet card for managing fuel and vehicle expenses.
     * - `commercial_choice_omni` - A virtual-only commercial card product for custom
     *   interchange agreements.
     * - `employee_benefits_prepaid` - A prepaid card for employee benefits, such as a
     *   health savings account (HSA).
     */
    program_type:
      | 'corporate_credit'
      | 'corporate_prepaid'
      | 'business_credit'
      | 'business_debit'
      | 'consumer_credit'
      | 'consumer_debit'
      | 'workplace_benefits_prepaid'
      | 'fleet'
      | 'commercial_choice_omni'
      | 'employee_benefits_prepaid';
  }

  export namespace CardProgram {
    /**
     * Details for a Commercial Choice Omni card. Present if and only if `program_type`
     * is equal to `commercial_choice_omni`.
     */
    export interface CommercialChoiceOmni {
      /**
       * The interchange rate for the card as a string containing a decimal number. For
       * example, 2.5% would be represented as "0.025".
       */
      rate: string | null;
    }

    /**
     * Details for a fleet card. Present if and only if `program_type` is equal to
     * `fleet`.
     */
    export interface Fleet {
      /**
       * The data the terminal prompts the cardholder for when the card is used, in
       * order. If not present, the cardholder is not prompted.
       */
      prompts: Array<Fleet.Prompt> | null;

      /**
       * Restricts what the card can be used to purchase at fuel merchants. If not
       * present, the card is not restricted.
       */
      purchase_restrictions: Fleet.PurchaseRestrictions | null;
    }

    export namespace Fleet {
      export interface Prompt {
        /**
         * The data to prompt for.
         *
         * - `generic_identifier` - A generic identifier. The terminal prompts for "User
         *   ID".
         * - `vehicle_identifier` - The identifier of the vehicle.
         * - `driver_identifier` - The identifier of the driver.
         * - `odometer_reading` - The odometer reading of the vehicle.
         * - `trailer_number` - The trailer number.
         * - `employee_number` - The employee number.
         * - `work_order_or_purchase_order_number` - The work order or purchase order
         *   number. Do not use this for cards that are also stored on file with merchants.
         */
        category:
          | 'generic_identifier'
          | 'vehicle_identifier'
          | 'driver_identifier'
          | 'odometer_reading'
          | 'trailer_number'
          | 'employee_number'
          | 'work_order_or_purchase_order_number';
      }

      /**
       * Restricts what the card can be used to purchase at fuel merchants. If not
       * present, the card is not restricted.
       */
      export interface PurchaseRestrictions {
        /**
         * The categories of products and services the card can be used to purchase.
         * Purchases in every other category are restricted.
         */
        allowed_categories: Array<PurchaseRestrictions.AllowedCategory>;

        /**
         * The grades of gasoline the card can be used to purchase. If not present, every
         * grade is allowed.
         */
        allowed_gasoline_grades: Array<PurchaseRestrictions.AllowedGasolineGrade> | null;
      }

      export namespace PurchaseRestrictions {
        export interface AllowedCategory {
          /**
           * The category that is allowed.
           *
           * - `gasoline` - Dispensed gasoline, including ethanol blends.
           * - `diesel` - Dispensed diesel, including biodiesel, diesel exhaust fluid, and
           *   heating oil.
           * - `off_road_fuel` - Dispensed off-road fuels, such as non-taxable gasoline and
           *   diesel and reefer fuel.
           * - `electric_vehicle_charging` - Electric vehicle charging.
           * - `natural_gas` - Dispensed compressed or liquefied natural gas, including
           *   hydrogen blends.
           * - `kerosene` - Dispensed kerosene.
           * - `aviation_fuel` - Aviation fuels.
           * - `marine_fuel` - Marine fuels.
           * - `packaged_fuel` - Packaged fuels sold in bulk, including containers of diesel
           *   exhaust fluid.
           * - `vehicle_products_and_services` - Vehicle products and services, such as motor
           *   oil, car washes, and repairs.
           * - `aviation_products_and_services` - Aviation products and services.
           * - `marine_products_and_services` - Marine products and services.
           * - `merchandise` - General merchandise.
           * - `store_services` - Store services.
           * - `tobacco` - Tobacco products.
           * - `alcohol` - Alcohol.
           * - `food` - Food and non-alcoholic beverages.
           * - `lottery` - Lottery tickets.
           * - `money_orders` - Money orders.
           * - `health_and_beauty` - Health and beauty care products.
           * - `general_publications` - General publications, such as newspapers and
           *   magazines.
           * - `prepaid_and_bill_pay` - Prepaid cards and bill payments.
           * - `cannabinoids` - Cannabinoid products.
           */
          category:
            | 'gasoline'
            | 'diesel'
            | 'off_road_fuel'
            | 'electric_vehicle_charging'
            | 'natural_gas'
            | 'kerosene'
            | 'aviation_fuel'
            | 'marine_fuel'
            | 'packaged_fuel'
            | 'vehicle_products_and_services'
            | 'aviation_products_and_services'
            | 'marine_products_and_services'
            | 'merchandise'
            | 'store_services'
            | 'tobacco'
            | 'alcohol'
            | 'food'
            | 'lottery'
            | 'money_orders'
            | 'health_and_beauty'
            | 'general_publications'
            | 'prepaid_and_bill_pay'
            | 'cannabinoids';
        }

        export interface AllowedGasolineGrade {
          /**
           * The grade of gasoline that is allowed.
           *
           * - `regular` - Regular gasoline, including blends.
           * - `mid_or_plus` - Mid-grade or plus gasoline, including blends.
           * - `premium_or_super` - Premium or super gasoline, including blends.
           */
          grade: 'regular' | 'mid_or_plus' | 'premium_or_super';
        }
      }
    }
  }

  /**
   * The name of the cardholder. Used to respond to Account Name Inquiry requests
   * from acquirers in Card Validations.
   */
  export interface CardholderName {
    /**
     * The cardholder's first name.
     */
    first: string;

    /**
     * The cardholder's last name.
     */
    last: string;

    /**
     * The cardholder's middle name.
     */
    middle: string | null;
  }

  /**
   * The contact information used in the two-factor steps for digital wallet card
   * creation. At least one field must be present to complete the digital wallet
   * steps.
   */
  export interface DigitalWallet {
    /**
     * The digital card profile assigned to this digital card. Card profiles may also
     * be assigned at the program level.
     */
    digital_card_profile_id: string | null;

    /**
     * An email address that can be used to verify the cardholder via one-time passcode
     * over email.
     */
    email: string | null;

    /**
     * A phone number that can be used to verify the cardholder via one-time passcode
     * over SMS. Returned in [E.164](https://en.wikipedia.org/wiki/E.164) format, for
     * example `+14155550123`.
     */
    phone: string | null;
  }

  export interface Renewal {
    /**
     * The month the Card expired in before this renewal, in M format (e.g., August is
     * 8).
     */
    previous_expiration_month: number;

    /**
     * The year the Card expired in before this renewal, in YYYY format (e.g., 2025).
     */
    previous_expiration_year: number;

    /**
     * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which
     * the Card was renewed.
     */
    renewed_at: string;
  }

  /**
   * Details about the Card this Card replaces, if it was created as a replacement.
   */
  export interface ReplacementFor {
    /**
     * The identifier of the replaced Card.
     */
    card_id: string;

    /**
     * Why the Card was replaced. Only `expiring` notifies merchants that have the
     * replaced Card on file of the new Card and moves Digital Wallet Tokens on the
     * replaced Card that have not been deactivated to the new Card.
     *
     * - `expiring` - The replaced card is expiring. Merchants with the replaced card
     *   on file will be notified of the new card, and its digital wallet tokens that
     *   have not been deactivated will move to the new card.
     * - `lost` - The replaced card was lost. Merchants will not be notified of the new
     *   card.
     * - `stolen` - The replaced card was stolen. Merchants will not be notified of the
     *   new card.
     * - `fraud` - The replaced card was used fraudulently. Merchants will not be
     *   notified of the new card.
     */
    reason: 'expiring' | 'lost' | 'stolen' | 'fraud';
  }
}

/**
 * An object containing the sensitive details (card number, CVC, PIN, etc) for a
 * Card. These details are not included in the Card object. If you'd prefer to
 * never access these details directly, you can use the
 * [embedded iframe](/documentation/embedded-card-component) to display the
 * information to your users.
 */
export interface CardDetails {
  /**
   * The identifier for the Card for which sensitive details have been returned.
   */
  card_id: string;

  /**
   * The month the card expires in M format (e.g., August is 8).
   */
  expiration_month: number;

  /**
   * The year the card expires in YYYY format (e.g., 2025).
   */
  expiration_year: number;

  /**
   * The 4-digit PIN for the card, for use with ATMs.
   */
  pin: string;

  /**
   * The card number.
   */
  primary_account_number: string;

  /**
   * A constant representing the object's type. For this resource it will always be
   * `card_details`.
   */
  type: 'card_details';

  /**
   * The three-digit verification code for the card. It's also known as the Card
   * Verification Code (CVC), the Card Verification Value (CVV), or the Card
   * Identification (CID).
   */
  verification_code: string;
}

/**
 * A short-lived token that authorizes Increase Card Elements to render the details
 * of a single Card.
 */
export interface CardDetailsToken {
  /**
   * The token. Pass this to the `@increasebank/card-elements` library in your
   * frontend. Treat it as a credential: it authorizes anyone holding it to read the
   * Card's details until it expires.
   */
  token: string;

  /**
   * The time the token will expire. Tokens are valid for one hour.
   */
  expires_at: string;

  /**
   * A constant representing the object's type. For this resource it will always be
   * `card_details_token`.
   */
  type: 'card_details_token';
}

/**
 * An object containing the iframe URL for a Card.
 */
export interface CardIframeURL {
  /**
   * The time the iframe URL will expire.
   */
  expires_at: string;

  /**
   * The iframe URL for the Card. Treat this as an opaque URL.
   */
  iframe_url: string;

  /**
   * A constant representing the object's type. For this resource it will always be
   * `card_iframe_url`.
   */
  type: 'card_iframe_url';
}

export interface CardCreateParams {
  /**
   * The Account the card should belong to.
   */
  account_id: string;

  /**
   * Controls that restrict how this card can be used.
   */
  authorization_controls?: CardCreateParams.AuthorizationControls;

  /**
   * The card's billing address. This is used in card authorizations to
   * [validate the address provided by the acquirer](/documentation/address-verification-system-codes-and-overrides).
   * If not provided, the address associated with the account's entity will be used.
   */
  billing_address?: CardCreateParams.BillingAddress;

  /**
   * Details about the specific type of card program being created.
   */
  card_program?: CardCreateParams.CardProgram;

  /**
   * The name of the cardholder. Used to respond to Account Name Inquiry requests
   * from acquirers in Card Validations.
   */
  cardholder_name?: CardCreateParams.CardholderName;

  /**
   * The description you choose to give the card.
   */
  description?: string;

  /**
   * The contact information used in the two-factor steps for digital wallet card
   * creation. To add the card to a digital wallet, you may supply an email or phone
   * number with this request. Otherwise, subscribe and then action a Real Time
   * Decision with the category `digital_wallet_token_requested` or
   * `digital_wallet_authentication_requested`.
   */
  digital_wallet?: CardCreateParams.DigitalWallet;

  /**
   * The Entity the card belongs to. You only need to supply this in rare situations
   * when the card is not for the Account holder.
   */
  entity_id?: string;

  /**
   * Details about the Card this Card replaces. Supply this when issuing a new Card
   * to take over from an existing one. The replaced Card is not canceled.
   */
  replacement_for?: CardCreateParams.ReplacementFor;

  [k: string]: unknown;
}

export namespace CardCreateParams {
  /**
   * Controls that restrict how this card can be used.
   */
  export interface AuthorizationControls {
    /**
     * Restricts which Merchant Acceptor IDs are allowed or blocked for authorizations
     * on this card.
     */
    merchant_acceptor_identifier?: AuthorizationControls.MerchantAcceptorIdentifier;

    /**
     * Restricts which Merchant Category Codes are allowed or blocked for
     * authorizations on this card.
     */
    merchant_category_code?: AuthorizationControls.MerchantCategoryCode;

    /**
     * Restricts which merchant countries are allowed or blocked for authorizations on
     * this card.
     */
    merchant_country?: AuthorizationControls.MerchantCountry;

    /**
     * Controls how many times this card can be used.
     */
    usage?: AuthorizationControls.Usage;

    [k: string]: unknown;
  }

  export namespace AuthorizationControls {
    /**
     * Restricts which Merchant Acceptor IDs are allowed or blocked for authorizations
     * on this card.
     */
    export interface MerchantAcceptorIdentifier {
      /**
       * The Merchant Acceptor IDs that are allowed for authorizations on this card.
       * Authorizations with Merchant Acceptor IDs not in this list will be declined.
       */
      allowed?: Array<MerchantAcceptorIdentifier.Allowed>;

      /**
       * The Merchant Acceptor IDs that are blocked for authorizations on this card.
       * Authorizations with Merchant Acceptor IDs in this list will be declined.
       */
      blocked?: Array<MerchantAcceptorIdentifier.Blocked>;
    }

    export namespace MerchantAcceptorIdentifier {
      export interface Allowed {
        /**
         * The Merchant Acceptor ID.
         */
        identifier: string;
      }

      export interface Blocked {
        /**
         * The Merchant Acceptor ID.
         */
        identifier: string;
      }
    }

    /**
     * Restricts which Merchant Category Codes are allowed or blocked for
     * authorizations on this card.
     */
    export interface MerchantCategoryCode {
      /**
       * The Merchant Category Codes that are allowed for authorizations on this card.
       * Authorizations with Merchant Category Codes not in this list will be declined.
       */
      allowed?: Array<MerchantCategoryCode.Allowed>;

      /**
       * The Merchant Category Codes that are blocked for authorizations on this card.
       * Authorizations with Merchant Category Codes in this list will be declined.
       */
      blocked?: Array<MerchantCategoryCode.Blocked>;
    }

    export namespace MerchantCategoryCode {
      export interface Allowed {
        /**
         * The Merchant Category Code.
         */
        code: string;
      }

      export interface Blocked {
        /**
         * The Merchant Category Code.
         */
        code: string;
      }
    }

    /**
     * Restricts which merchant countries are allowed or blocked for authorizations on
     * this card.
     */
    export interface MerchantCountry {
      /**
       * The merchant countries that are allowed for authorizations on this card.
       * Authorizations with merchant countries not in this list will be declined.
       */
      allowed?: Array<MerchantCountry.Allowed>;

      /**
       * The merchant countries that are blocked for authorizations on this card.
       * Authorizations with merchant countries in this list will be declined.
       */
      blocked?: Array<MerchantCountry.Blocked>;
    }

    export namespace MerchantCountry {
      export interface Allowed {
        /**
         * The ISO 3166-1 alpha-2 country code.
         */
        country: string;
      }

      export interface Blocked {
        /**
         * The ISO 3166-1 alpha-2 country code.
         */
        country: string;
      }
    }

    /**
     * Controls how many times this card can be used.
     */
    export interface Usage {
      /**
       * Whether the card is for a single use or multiple uses.
       *
       * - `single_use` - The card can only be used for a single authorization.
       * - `multi_use` - The card can be used for multiple authorizations.
       */
      category: 'single_use' | 'multi_use';

      /**
       * Controls for multi-use cards. Required if and only if `category` is `multi_use`.
       */
      multi_use?: Usage.MultiUse;

      /**
       * Controls for single-use cards. Required if and only if `category` is
       * `single_use`.
       */
      single_use?: Usage.SingleUse;
    }

    export namespace Usage {
      /**
       * Controls for multi-use cards. Required if and only if `category` is `multi_use`.
       */
      export interface MultiUse {
        /**
         * Spending limits for this card. The most restrictive limit applies if multiple
         * limits match.
         */
        spending_limits?: Array<MultiUse.SpendingLimit>;
      }

      export namespace MultiUse {
        export interface SpendingLimit {
          /**
           * The interval at which the spending limit is enforced.
           *
           * - `all_time` - The spending limit applies over the lifetime of the card.
           * - `per_transaction` - The spending limit applies per transaction.
           * - `per_day` - The spending limit applies per day. Resets nightly at midnight
           *   UTC.
           * - `per_week` - The spending limit applies per week. Resets weekly on Mondays at
           *   midnight UTC.
           * - `per_month` - The spending limit applies per month. Resets on the first of the
           *   month, midnight UTC.
           */
          interval: 'all_time' | 'per_transaction' | 'per_day' | 'per_week' | 'per_month';

          /**
           * The maximum settlement amount permitted in the given interval.
           */
          settlement_amount: number;

          /**
           * The Merchant Category Codes this spending limit applies to. If not set, the
           * limit applies to all transactions.
           */
          merchant_category_codes?: Array<SpendingLimit.MerchantCategoryCode>;
        }

        export namespace SpendingLimit {
          export interface MerchantCategoryCode {
            /**
             * The Merchant Category Code.
             */
            code: string;
          }
        }
      }

      /**
       * Controls for single-use cards. Required if and only if `category` is
       * `single_use`.
       */
      export interface SingleUse {
        /**
         * The settlement amount constraint for this single-use card.
         */
        settlement_amount: SingleUse.SettlementAmount;
      }

      export namespace SingleUse {
        /**
         * The settlement amount constraint for this single-use card.
         */
        export interface SettlementAmount {
          /**
           * The operator used to compare the settlement amount.
           *
           * - `equals` - The settlement amount must be exactly the specified value.
           * - `less_than_or_equals` - The settlement amount must be less than or equal to
           *   the specified value.
           */
          comparison: 'equals' | 'less_than_or_equals';

          /**
           * The settlement amount value.
           */
          value: number;
        }
      }
    }
  }

  /**
   * The card's billing address. This is used in card authorizations to
   * [validate the address provided by the acquirer](/documentation/address-verification-system-codes-and-overrides).
   * If not provided, the address associated with the account's entity will be used.
   */
  export interface BillingAddress {
    /**
     * The city of the billing address.
     */
    city: string;

    /**
     * The first line of the billing address.
     */
    line1: string;

    /**
     * The postal code of the billing address.
     */
    postal_code: string;

    /**
     * The US state of the billing address.
     */
    state: string;

    /**
     * The second line of the billing address.
     */
    line2?: string;
  }

  /**
   * Details about the specific type of card program being created.
   */
  export interface CardProgram {
    /**
     * The type of card to create.
     *
     * - `corporate_credit` - A corporate credit card.
     * - `corporate_prepaid` - A corporate prepaid card.
     * - `business_credit` - A business credit card.
     * - `business_debit` - A business debit card.
     * - `consumer_credit` - A consumer credit card.
     * - `consumer_debit` - A consumer debit card.
     * - `workplace_benefits_prepaid` - A prepaid card for workplace benefits
     *   (FSA/HRA).
     * - `fleet` - A fleet card for managing fuel and vehicle expenses.
     * - `commercial_choice_omni` - A virtual-only commercial card product for custom
     *   interchange agreements.
     * - `employee_benefits_prepaid` - A prepaid card for employee benefits, such as a
     *   health savings account (HSA).
     */
    program_type:
      | 'corporate_credit'
      | 'corporate_prepaid'
      | 'business_credit'
      | 'business_debit'
      | 'consumer_credit'
      | 'consumer_debit'
      | 'workplace_benefits_prepaid'
      | 'fleet'
      | 'commercial_choice_omni'
      | 'employee_benefits_prepaid';

    /**
     * Details for a Commercial Choice Omni card. Required if `program_type` is equal
     * to `commercial_choice_omni`.
     */
    commercial_choice_omni?: CardProgram.CommercialChoiceOmni;

    /**
     * Details for a fleet card. Required if `program_type` is equal to `fleet`.
     */
    fleet?: CardProgram.Fleet;
  }

  export namespace CardProgram {
    /**
     * Details for a Commercial Choice Omni card. Required if `program_type` is equal
     * to `commercial_choice_omni`.
     */
    export interface CommercialChoiceOmni {
      /**
       * The interchange rate for the card as a string containing a decimal number. For
       * example, 2.5% would be represented as "0.025". The rate must be one of the rates
       * set up for your program, and is required if your program has more than one.
       */
      rate?: string;
    }

    /**
     * Details for a fleet card. Required if `program_type` is equal to `fleet`.
     */
    export interface Fleet {
      /**
       * The data the terminal prompts the cardholder for when the card is used, in
       * order. The cardholder enters each value as digits and can skip a prompt. If not
       * provided, the cardholder is not prompted.
       */
      prompts?: Array<Fleet.Prompt>;

      /**
       * Restricts what the card can be used to purchase at fuel merchants. The
       * restrictions are enforced by terminals that support Visa Fleet chip cards. If
       * not provided, the card is not restricted.
       */
      purchase_restrictions?: Fleet.PurchaseRestrictions;
    }

    export namespace Fleet {
      export interface Prompt {
        /**
         * The data to prompt for. Each category can only be prompted for once, and only
         * one of `generic_identifier`, `vehicle_identifier`, and `driver_identifier` can
         * be prompted for.
         *
         * - `generic_identifier` - A generic identifier. The terminal prompts for "User
         *   ID".
         * - `vehicle_identifier` - The identifier of the vehicle.
         * - `driver_identifier` - The identifier of the driver.
         * - `odometer_reading` - The odometer reading of the vehicle.
         * - `trailer_number` - The trailer number.
         * - `employee_number` - The employee number.
         * - `work_order_or_purchase_order_number` - The work order or purchase order
         *   number. Do not use this for cards that are also stored on file with merchants.
         */
        category:
          | 'generic_identifier'
          | 'vehicle_identifier'
          | 'driver_identifier'
          | 'odometer_reading'
          | 'trailer_number'
          | 'employee_number'
          | 'work_order_or_purchase_order_number';
      }

      /**
       * Restricts what the card can be used to purchase at fuel merchants. The
       * restrictions are enforced by terminals that support Visa Fleet chip cards. If
       * not provided, the card is not restricted.
       */
      export interface PurchaseRestrictions {
        /**
         * The categories of products and services the card can be used to purchase.
         * Purchases in every other category are restricted.
         */
        allowed_categories: Array<PurchaseRestrictions.AllowedCategory>;

        /**
         * The grades of gasoline the card can be used to purchase. Requires `gasoline` to
         * be an allowed category. If not provided, every grade is allowed.
         */
        allowed_gasoline_grades?: Array<PurchaseRestrictions.AllowedGasolineGrade>;
      }

      export namespace PurchaseRestrictions {
        export interface AllowedCategory {
          /**
           * The category that is allowed.
           *
           * - `gasoline` - Dispensed gasoline, including ethanol blends.
           * - `diesel` - Dispensed diesel, including biodiesel, diesel exhaust fluid, and
           *   heating oil.
           * - `off_road_fuel` - Dispensed off-road fuels, such as non-taxable gasoline and
           *   diesel and reefer fuel.
           * - `electric_vehicle_charging` - Electric vehicle charging.
           * - `natural_gas` - Dispensed compressed or liquefied natural gas, including
           *   hydrogen blends.
           * - `kerosene` - Dispensed kerosene.
           * - `aviation_fuel` - Aviation fuels.
           * - `marine_fuel` - Marine fuels.
           * - `packaged_fuel` - Packaged fuels sold in bulk, including containers of diesel
           *   exhaust fluid.
           * - `vehicle_products_and_services` - Vehicle products and services, such as motor
           *   oil, car washes, and repairs.
           * - `aviation_products_and_services` - Aviation products and services.
           * - `marine_products_and_services` - Marine products and services.
           * - `merchandise` - General merchandise.
           * - `store_services` - Store services.
           * - `tobacco` - Tobacco products.
           * - `alcohol` - Alcohol.
           * - `food` - Food and non-alcoholic beverages.
           * - `lottery` - Lottery tickets.
           * - `money_orders` - Money orders.
           * - `health_and_beauty` - Health and beauty care products.
           * - `general_publications` - General publications, such as newspapers and
           *   magazines.
           * - `prepaid_and_bill_pay` - Prepaid cards and bill payments.
           * - `cannabinoids` - Cannabinoid products.
           */
          category:
            | 'gasoline'
            | 'diesel'
            | 'off_road_fuel'
            | 'electric_vehicle_charging'
            | 'natural_gas'
            | 'kerosene'
            | 'aviation_fuel'
            | 'marine_fuel'
            | 'packaged_fuel'
            | 'vehicle_products_and_services'
            | 'aviation_products_and_services'
            | 'marine_products_and_services'
            | 'merchandise'
            | 'store_services'
            | 'tobacco'
            | 'alcohol'
            | 'food'
            | 'lottery'
            | 'money_orders'
            | 'health_and_beauty'
            | 'general_publications'
            | 'prepaid_and_bill_pay'
            | 'cannabinoids';
        }

        export interface AllowedGasolineGrade {
          /**
           * The grade of gasoline that is allowed.
           *
           * - `regular` - Regular gasoline, including blends.
           * - `mid_or_plus` - Mid-grade or plus gasoline, including blends.
           * - `premium_or_super` - Premium or super gasoline, including blends.
           */
          grade: 'regular' | 'mid_or_plus' | 'premium_or_super';
        }
      }
    }
  }

  /**
   * The name of the cardholder. Used to respond to Account Name Inquiry requests
   * from acquirers in Card Validations.
   */
  export interface CardholderName {
    /**
     * The cardholder's first name.
     */
    first: string;

    /**
     * The cardholder's last name.
     */
    last: string;

    /**
     * The cardholder's middle name.
     */
    middle?: string;
  }

  /**
   * The contact information used in the two-factor steps for digital wallet card
   * creation. To add the card to a digital wallet, you may supply an email or phone
   * number with this request. Otherwise, subscribe and then action a Real Time
   * Decision with the category `digital_wallet_token_requested` or
   * `digital_wallet_authentication_requested`.
   */
  export interface DigitalWallet {
    /**
     * The digital card profile assigned to this digital card.
     */
    digital_card_profile_id?: string;

    /**
     * An email address that can be used to contact and verify the cardholder via
     * one-time passcode over email.
     */
    email?: string;

    /**
     * A phone number that can be used to contact and verify the cardholder via
     * one-time passcode over SMS. Accepts formats like `+14155550123`, `4155550123`,
     * `415-555-0123`, or `(415) 555-0123`.
     */
    phone?: string;
  }

  /**
   * Details about the Card this Card replaces. Supply this when issuing a new Card
   * to take over from an existing one. The replaced Card is not canceled.
   */
  export interface ReplacementFor {
    /**
     * The identifier of the Card being replaced.
     */
    card_id: string;

    /**
     * Why the Card is being replaced. Only `expiring` notifies merchants that have the
     * replaced Card on file of the new Card and moves Digital Wallet Tokens on the
     * replaced Card that have not been deactivated to the new Card.
     *
     * - `expiring` - The replaced card is expiring. Merchants with the replaced card
     *   on file will be notified of the new card, and its digital wallet tokens that
     *   have not been deactivated will move to the new card.
     * - `lost` - The replaced card was lost. Merchants will not be notified of the new
     *   card.
     * - `stolen` - The replaced card was stolen. Merchants will not be notified of the
     *   new card.
     * - `fraud` - The replaced card was used fraudulently. Merchants will not be
     *   notified of the new card.
     */
    reason: 'expiring' | 'lost' | 'stolen' | 'fraud';
  }
}

export interface CardUpdateParams {
  /**
   * Controls that restrict how this card can be used.
   */
  authorization_controls?: CardUpdateParams.AuthorizationControls;

  /**
   * The card's billing address. This is used in card authorizations to
   * [validate the address provided by the acquirer](/documentation/address-verification-system-codes-and-overrides).
   * If not provided, the address associated with the account's entity will be used.
   */
  billing_address?: CardUpdateParams.BillingAddress;

  /**
   * The description you choose to give the card.
   */
  description?: string;

  /**
   * The contact information used in the two-factor steps for digital wallet card
   * creation. At least one field must be present to complete the digital wallet
   * steps.
   */
  digital_wallet?: CardUpdateParams.DigitalWallet;

  /**
   * The Entity the card belongs to. You only need to supply this in rare situations
   * when the card is not for the Account holder.
   */
  entity_id?: string;

  /**
   * The status to update the Card with.
   *
   * - `active` - The card is active.
   * - `disabled` - The card is temporarily disabled.
   * - `canceled` - The card is permanently canceled.
   */
  status?: 'active' | 'disabled' | 'canceled';

  [k: string]: unknown;
}

export namespace CardUpdateParams {
  /**
   * Controls that restrict how this card can be used.
   */
  export interface AuthorizationControls {
    /**
     * Restricts which Merchant Acceptor IDs are allowed or blocked for authorizations
     * on this card.
     */
    merchant_acceptor_identifier?: AuthorizationControls.MerchantAcceptorIdentifier;

    /**
     * Restricts which Merchant Category Codes are allowed or blocked for
     * authorizations on this card.
     */
    merchant_category_code?: AuthorizationControls.MerchantCategoryCode;

    /**
     * Restricts which merchant countries are allowed or blocked for authorizations on
     * this card.
     */
    merchant_country?: AuthorizationControls.MerchantCountry;

    /**
     * Controls how many times this card can be used.
     */
    usage?: AuthorizationControls.Usage;

    [k: string]: unknown;
  }

  export namespace AuthorizationControls {
    /**
     * Restricts which Merchant Acceptor IDs are allowed or blocked for authorizations
     * on this card.
     */
    export interface MerchantAcceptorIdentifier {
      /**
       * The Merchant Acceptor IDs that are allowed for authorizations on this card.
       * Authorizations with Merchant Acceptor IDs not in this list will be declined.
       */
      allowed?: Array<MerchantAcceptorIdentifier.Allowed>;

      /**
       * The Merchant Acceptor IDs that are blocked for authorizations on this card.
       * Authorizations with Merchant Acceptor IDs in this list will be declined.
       */
      blocked?: Array<MerchantAcceptorIdentifier.Blocked>;
    }

    export namespace MerchantAcceptorIdentifier {
      export interface Allowed {
        /**
         * The Merchant Acceptor ID.
         */
        identifier: string;
      }

      export interface Blocked {
        /**
         * The Merchant Acceptor ID.
         */
        identifier: string;
      }
    }

    /**
     * Restricts which Merchant Category Codes are allowed or blocked for
     * authorizations on this card.
     */
    export interface MerchantCategoryCode {
      /**
       * The Merchant Category Codes that are allowed for authorizations on this card.
       * Authorizations with Merchant Category Codes not in this list will be declined.
       */
      allowed?: Array<MerchantCategoryCode.Allowed>;

      /**
       * The Merchant Category Codes that are blocked for authorizations on this card.
       * Authorizations with Merchant Category Codes in this list will be declined.
       */
      blocked?: Array<MerchantCategoryCode.Blocked>;
    }

    export namespace MerchantCategoryCode {
      export interface Allowed {
        /**
         * The Merchant Category Code.
         */
        code: string;
      }

      export interface Blocked {
        /**
         * The Merchant Category Code.
         */
        code: string;
      }
    }

    /**
     * Restricts which merchant countries are allowed or blocked for authorizations on
     * this card.
     */
    export interface MerchantCountry {
      /**
       * The merchant countries that are allowed for authorizations on this card.
       * Authorizations with merchant countries not in this list will be declined.
       */
      allowed?: Array<MerchantCountry.Allowed>;

      /**
       * The merchant countries that are blocked for authorizations on this card.
       * Authorizations with merchant countries in this list will be declined.
       */
      blocked?: Array<MerchantCountry.Blocked>;
    }

    export namespace MerchantCountry {
      export interface Allowed {
        /**
         * The ISO 3166-1 alpha-2 country code.
         */
        country: string;
      }

      export interface Blocked {
        /**
         * The ISO 3166-1 alpha-2 country code.
         */
        country: string;
      }
    }

    /**
     * Controls how many times this card can be used.
     */
    export interface Usage {
      /**
       * Whether the card is for a single use or multiple uses.
       *
       * - `single_use` - The card can only be used for a single authorization.
       * - `multi_use` - The card can be used for multiple authorizations.
       */
      category: 'single_use' | 'multi_use';

      /**
       * Controls for multi-use cards. Required if and only if `category` is `multi_use`.
       */
      multi_use?: Usage.MultiUse;

      /**
       * Controls for single-use cards. Required if and only if `category` is
       * `single_use`.
       */
      single_use?: Usage.SingleUse;
    }

    export namespace Usage {
      /**
       * Controls for multi-use cards. Required if and only if `category` is `multi_use`.
       */
      export interface MultiUse {
        /**
         * Spending limits for this card. The most restrictive limit applies if multiple
         * limits match.
         */
        spending_limits?: Array<MultiUse.SpendingLimit>;
      }

      export namespace MultiUse {
        export interface SpendingLimit {
          /**
           * The interval at which the spending limit is enforced.
           *
           * - `all_time` - The spending limit applies over the lifetime of the card.
           * - `per_transaction` - The spending limit applies per transaction.
           * - `per_day` - The spending limit applies per day. Resets nightly at midnight
           *   UTC.
           * - `per_week` - The spending limit applies per week. Resets weekly on Mondays at
           *   midnight UTC.
           * - `per_month` - The spending limit applies per month. Resets on the first of the
           *   month, midnight UTC.
           */
          interval: 'all_time' | 'per_transaction' | 'per_day' | 'per_week' | 'per_month';

          /**
           * The maximum settlement amount permitted in the given interval.
           */
          settlement_amount: number;

          /**
           * The Merchant Category Codes this spending limit applies to. If not set, the
           * limit applies to all transactions.
           */
          merchant_category_codes?: Array<SpendingLimit.MerchantCategoryCode>;
        }

        export namespace SpendingLimit {
          export interface MerchantCategoryCode {
            /**
             * The Merchant Category Code.
             */
            code: string;
          }
        }
      }

      /**
       * Controls for single-use cards. Required if and only if `category` is
       * `single_use`.
       */
      export interface SingleUse {
        /**
         * The settlement amount constraint for this single-use card.
         */
        settlement_amount: SingleUse.SettlementAmount;
      }

      export namespace SingleUse {
        /**
         * The settlement amount constraint for this single-use card.
         */
        export interface SettlementAmount {
          /**
           * The operator used to compare the settlement amount.
           *
           * - `equals` - The settlement amount must be exactly the specified value.
           * - `less_than_or_equals` - The settlement amount must be less than or equal to
           *   the specified value.
           */
          comparison: 'equals' | 'less_than_or_equals';

          /**
           * The settlement amount value.
           */
          value: number;
        }
      }
    }
  }

  /**
   * The card's billing address. This is used in card authorizations to
   * [validate the address provided by the acquirer](/documentation/address-verification-system-codes-and-overrides).
   * If not provided, the address associated with the account's entity will be used.
   */
  export interface BillingAddress {
    /**
     * The city of the billing address.
     */
    city: string;

    /**
     * The first line of the billing address.
     */
    line1: string;

    /**
     * The postal code of the billing address.
     */
    postal_code: string;

    /**
     * The US state of the billing address.
     */
    state: string;

    /**
     * The second line of the billing address.
     */
    line2?: string;
  }

  /**
   * The contact information used in the two-factor steps for digital wallet card
   * creation. At least one field must be present to complete the digital wallet
   * steps.
   */
  export interface DigitalWallet {
    /**
     * The digital card profile assigned to this digital card.
     */
    digital_card_profile_id?: string;

    /**
     * An email address that can be used to verify the cardholder via one-time passcode
     * over email. Send `null` to clear the email address. Omit this field to leave it
     * unchanged.
     */
    email?: string | null;

    /**
     * A phone number that can be used to verify the cardholder via one-time passcode
     * over SMS. Accepts formats like `+14155550123`, `4155550123`, `415-555-0123`, or
     * `(415) 555-0123`. Send `null` to clear the phone number. Omit this field to
     * leave it unchanged.
     */
    phone?: string | null;
  }
}

export interface CardListParams extends PageParams {
  /**
   * Filter Cards to ones belonging to the specified Account.
   */
  account_id?: string;

  created_at?: CardListParams.CreatedAt;

  /**
   * Filter records to the one with the specified `idempotency_key` you chose for
   * that object. This value is unique across Increase and is used to ensure that a
   * request is only processed once. Learn more about
   * [idempotency](https://increase.com/documentation/idempotency-keys).
   */
  idempotency_key?: string;

  status?: CardListParams.Status;
}

export namespace CardListParams {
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
     * Filter Cards by status. For GET requests, this should be encoded as a
     * comma-delimited string, such as `?in=one,two,three`.
     */
    in?: Array<'active' | 'disabled' | 'canceled'>;
  }
}

export interface CardCreateDetailsIframeParams {
  /**
   * The identifier of the Physical Card to create an iframe for. This will inform
   * the appearance of the card rendered in the iframe.
   */
  physical_card_id?: string;
}

export interface CardUpdateEncryptedPinParams {
  /**
   * The PIN, encrypted in your end user's browser with the Card PIN encryption
   * library for this Card. Treat this as an opaque string.
   */
  encrypted_pin: string;
}

export interface CardUpdatePinParams {
  /**
   * The 4-digit PIN for the card, for use with ATMs.
   */
  pin: string;
}

export declare namespace Cards {
  export {
    type Card as Card,
    type CardDetails as CardDetails,
    type CardDetailsToken as CardDetailsToken,
    type CardIframeURL as CardIframeURL,
    type CardsPage as CardsPage,
    type CardCreateParams as CardCreateParams,
    type CardUpdateParams as CardUpdateParams,
    type CardListParams as CardListParams,
    type CardCreateDetailsIframeParams as CardCreateDetailsIframeParams,
    type CardUpdateEncryptedPinParams as CardUpdateEncryptedPinParams,
    type CardUpdatePinParams as CardUpdatePinParams,
  };
}
