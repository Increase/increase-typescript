// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AccountRevenuePaymentsAPI from './account-revenue-payments';
import { AccountRevenuePaymentCreateParams, AccountRevenuePayments } from './account-revenue-payments';
import * as AccountStatementsAPI from './account-statements';
import { AccountStatementCreateParams, AccountStatements } from './account-statements';
import * as ACHTransfersAPI from './ach-transfers';
import {
  ACHTransferCreateNotificationOfChangeParams,
  ACHTransferReturnParams,
  ACHTransferSettleParams,
  ACHTransfers,
} from './ach-transfers';
import * as CardAuthenticationsAPI from './card-authentications';
import {
  CardAuthenticationChallengeAttemptsParams,
  CardAuthenticationCreateParams,
  CardAuthentications,
} from './card-authentications';
import * as CardAuthorizationExpirationsAPI from './card-authorization-expirations';
import {
  CardAuthorizationExpirationCreateParams,
  CardAuthorizationExpirations,
} from './card-authorization-expirations';
import * as CardAuthorizationsAPI from './card-authorizations';
import {
  CardAuthorizationCreateParams,
  CardAuthorizationCreateResponse,
  CardAuthorizations,
} from './card-authorizations';
import * as CardBalanceInquiriesAPI from './card-balance-inquiries';
import { CardBalanceInquiries, CardBalanceInquiryCreateParams } from './card-balance-inquiries';
import * as CardDisputesAPI from './card-disputes';
import { CardDisputeActionParams, CardDisputes } from './card-disputes';
import * as CardFinancialsAPI from './card-financials';
import { CardFinancialCreateParams, CardFinancials } from './card-financials';
import * as CardFuelConfirmationsAPI from './card-fuel-confirmations';
import { CardFuelConfirmationCreateParams, CardFuelConfirmations } from './card-fuel-confirmations';
import * as CardIncrementsAPI from './card-increments';
import { CardIncrementCreateParams, CardIncrements } from './card-increments';
import * as CardPurchaseSupplementsAPI from './card-purchase-supplements';
import { CardPurchaseSupplementCreateParams, CardPurchaseSupplements } from './card-purchase-supplements';
import * as CardRefundsAPI from './card-refunds';
import { CardRefundCreateParams, CardRefunds } from './card-refunds';
import * as CardReversalsAPI from './card-reversals';
import { CardReversalCreateParams, CardReversals } from './card-reversals';
import * as CardSettlementsAPI from './card-settlements';
import { CardSettlementCreateParams, CardSettlements } from './card-settlements';
import * as CardTokensAPI from './card-tokens';
import { CardTokenCreateParams, CardTokens } from './card-tokens';
import * as CardValidationsAPI from './card-validations';
import { CardValidationCreateParams, CardValidations } from './card-validations';
import * as CheckDepositsAPI from './check-deposits';
import { CheckDepositAdjustmentParams, CheckDepositSubmitParams, CheckDeposits } from './check-deposits';
import * as CheckTransfersAPI from './check-transfers';
import { CheckTransfers } from './check-transfers';
import * as CheckbooksAPI from './checkbooks';
import { Checkbooks } from './checkbooks';
import * as DigitalWalletTokenRequestsAPI from './digital-wallet-token-requests';
import {
  DigitalWalletTokenRequestCreateParams,
  DigitalWalletTokenRequestCreateResponse,
  DigitalWalletTokenRequests,
} from './digital-wallet-token-requests';
import * as EntitiesAPI from './entities';
import { Entities, EntityUpdateValidationParams } from './entities';
import * as EntityOnboardingSessionsAPI from './entity-onboarding-sessions';
import { EntityOnboardingSessions } from './entity-onboarding-sessions';
import * as ExportsAPI from './exports';
import { ExportCreateParams, Exports } from './exports';
import * as FednowTransfersAPI from './fednow-transfers';
import { FednowTransferCompleteParams, FednowTransfers } from './fednow-transfers';
import * as InboundACHTransfersAPI from './inbound-ach-transfers';
import { InboundACHTransferCreateParams, InboundACHTransfers } from './inbound-ach-transfers';
import * as InboundCheckDepositsAPI from './inbound-check-deposits';
import {
  InboundCheckDepositAdjustmentParams,
  InboundCheckDepositCreateParams,
  InboundCheckDeposits,
} from './inbound-check-deposits';
import * as InboundFednowTransfersAPI from './inbound-fednow-transfers';
import { InboundFednowTransferCreateParams, InboundFednowTransfers } from './inbound-fednow-transfers';
import * as InboundMailItemsAPI from './inbound-mail-items';
import { InboundMailItemCreateParams, InboundMailItems } from './inbound-mail-items';
import * as InboundRealTimePaymentsTransfersAPI from './inbound-real-time-payments-transfers';
import {
  InboundRealTimePaymentsTransferCreateParams,
  InboundRealTimePaymentsTransfers,
} from './inbound-real-time-payments-transfers';
import * as InboundWireDrawdownRequestsAPI from './inbound-wire-drawdown-requests';
import {
  InboundWireDrawdownRequestCreateParams,
  InboundWireDrawdownRequests,
} from './inbound-wire-drawdown-requests';
import * as InboundWireTransfersAPI from './inbound-wire-transfers';
import { InboundWireTransferCreateParams, InboundWireTransfers } from './inbound-wire-transfers';
import * as InterestPaymentsAPI from './interest-payments';
import { InterestPaymentCreateParams, InterestPayments } from './interest-payments';
import * as PendingTransactionsAPI from './pending-transactions';
import { PendingTransactions } from './pending-transactions';
import * as PhysicalCardsAPI from './physical-cards';
import { PhysicalCardAdvanceShipmentParams, PhysicalCardCreateParams, PhysicalCards } from './physical-cards';
import * as ProgramsAPI from './programs';
import { ProgramCreateParams, Programs } from './programs';
import * as RealTimePaymentsTransfersAPI from './real-time-payments-transfers';
import {
  RealTimePaymentsTransferCompleteParams,
  RealTimePaymentsTransfers,
} from './real-time-payments-transfers';
import * as SecurityAuditLogsAPI from './security-audit-logs';
import { SecurityAuditLogs } from './security-audit-logs';
import * as WireDrawdownRequestsAPI from './wire-drawdown-requests';
import { WireDrawdownRequestRefuseParams, WireDrawdownRequests } from './wire-drawdown-requests';
import * as WireTransfersAPI from './wire-transfers';
import { WireTransfers } from './wire-transfers';

export class Simulations extends APIResource {
  interestPayments: InterestPaymentsAPI.InterestPayments = new InterestPaymentsAPI.InterestPayments(
    this._client,
  );
  accountRevenuePayments: AccountRevenuePaymentsAPI.AccountRevenuePayments =
    new AccountRevenuePaymentsAPI.AccountRevenuePayments(this._client);
  cardAuthorizations: CardAuthorizationsAPI.CardAuthorizations = new CardAuthorizationsAPI.CardAuthorizations(
    this._client,
  );
  cardBalanceInquiries: CardBalanceInquiriesAPI.CardBalanceInquiries =
    new CardBalanceInquiriesAPI.CardBalanceInquiries(this._client);
  cardValidations: CardValidationsAPI.CardValidations = new CardValidationsAPI.CardValidations(this._client);
  cardFinancials: CardFinancialsAPI.CardFinancials = new CardFinancialsAPI.CardFinancials(this._client);
  cardAuthorizationExpirations: CardAuthorizationExpirationsAPI.CardAuthorizationExpirations =
    new CardAuthorizationExpirationsAPI.CardAuthorizationExpirations(this._client);
  cardSettlements: CardSettlementsAPI.CardSettlements = new CardSettlementsAPI.CardSettlements(this._client);
  cardReversals: CardReversalsAPI.CardReversals = new CardReversalsAPI.CardReversals(this._client);
  cardIncrements: CardIncrementsAPI.CardIncrements = new CardIncrementsAPI.CardIncrements(this._client);
  cardFuelConfirmations: CardFuelConfirmationsAPI.CardFuelConfirmations =
    new CardFuelConfirmationsAPI.CardFuelConfirmations(this._client);
  cardRefunds: CardRefundsAPI.CardRefunds = new CardRefundsAPI.CardRefunds(this._client);
  cardAuthentications: CardAuthenticationsAPI.CardAuthentications =
    new CardAuthenticationsAPI.CardAuthentications(this._client);
  cardPurchaseSupplements: CardPurchaseSupplementsAPI.CardPurchaseSupplements =
    new CardPurchaseSupplementsAPI.CardPurchaseSupplements(this._client);
  cardDisputes: CardDisputesAPI.CardDisputes = new CardDisputesAPI.CardDisputes(this._client);
  physicalCards: PhysicalCardsAPI.PhysicalCards = new PhysicalCardsAPI.PhysicalCards(this._client);
  digitalWalletTokenRequests: DigitalWalletTokenRequestsAPI.DigitalWalletTokenRequests =
    new DigitalWalletTokenRequestsAPI.DigitalWalletTokenRequests(this._client);
  pendingTransactions: PendingTransactionsAPI.PendingTransactions =
    new PendingTransactionsAPI.PendingTransactions(this._client);
  achTransfers: ACHTransfersAPI.ACHTransfers = new ACHTransfersAPI.ACHTransfers(this._client);
  inboundACHTransfers: InboundACHTransfersAPI.InboundACHTransfers =
    new InboundACHTransfersAPI.InboundACHTransfers(this._client);
  wireTransfers: WireTransfersAPI.WireTransfers = new WireTransfersAPI.WireTransfers(this._client);
  inboundWireTransfers: InboundWireTransfersAPI.InboundWireTransfers =
    new InboundWireTransfersAPI.InboundWireTransfers(this._client);
  wireDrawdownRequests: WireDrawdownRequestsAPI.WireDrawdownRequests =
    new WireDrawdownRequestsAPI.WireDrawdownRequests(this._client);
  inboundWireDrawdownRequests: InboundWireDrawdownRequestsAPI.InboundWireDrawdownRequests =
    new InboundWireDrawdownRequestsAPI.InboundWireDrawdownRequests(this._client);
  checkTransfers: CheckTransfersAPI.CheckTransfers = new CheckTransfersAPI.CheckTransfers(this._client);
  checkbooks: CheckbooksAPI.Checkbooks = new CheckbooksAPI.Checkbooks(this._client);
  inboundCheckDeposits: InboundCheckDepositsAPI.InboundCheckDeposits =
    new InboundCheckDepositsAPI.InboundCheckDeposits(this._client);
  realTimePaymentsTransfers: RealTimePaymentsTransfersAPI.RealTimePaymentsTransfers =
    new RealTimePaymentsTransfersAPI.RealTimePaymentsTransfers(this._client);
  inboundRealTimePaymentsTransfers: InboundRealTimePaymentsTransfersAPI.InboundRealTimePaymentsTransfers =
    new InboundRealTimePaymentsTransfersAPI.InboundRealTimePaymentsTransfers(this._client);
  fednowTransfers: FednowTransfersAPI.FednowTransfers = new FednowTransfersAPI.FednowTransfers(this._client);
  inboundFednowTransfers: InboundFednowTransfersAPI.InboundFednowTransfers =
    new InboundFednowTransfersAPI.InboundFednowTransfers(this._client);
  checkDeposits: CheckDepositsAPI.CheckDeposits = new CheckDepositsAPI.CheckDeposits(this._client);
  inboundMailItems: InboundMailItemsAPI.InboundMailItems = new InboundMailItemsAPI.InboundMailItems(
    this._client,
  );
  entities: EntitiesAPI.Entities = new EntitiesAPI.Entities(this._client);
  entityOnboardingSessions: EntityOnboardingSessionsAPI.EntityOnboardingSessions =
    new EntityOnboardingSessionsAPI.EntityOnboardingSessions(this._client);
  programs: ProgramsAPI.Programs = new ProgramsAPI.Programs(this._client);
  accountStatements: AccountStatementsAPI.AccountStatements = new AccountStatementsAPI.AccountStatements(
    this._client,
  );
  exports: ExportsAPI.Exports = new ExportsAPI.Exports(this._client);
  securityAuditLogs: SecurityAuditLogsAPI.SecurityAuditLogs = new SecurityAuditLogsAPI.SecurityAuditLogs(
    this._client,
  );
  cardTokens: CardTokensAPI.CardTokens = new CardTokensAPI.CardTokens(this._client);
}

Simulations.InterestPayments = InterestPayments;
Simulations.AccountRevenuePayments = AccountRevenuePayments;
Simulations.CardAuthorizations = CardAuthorizations;
Simulations.CardBalanceInquiries = CardBalanceInquiries;
Simulations.CardValidations = CardValidations;
Simulations.CardFinancials = CardFinancials;
Simulations.CardAuthorizationExpirations = CardAuthorizationExpirations;
Simulations.CardSettlements = CardSettlements;
Simulations.CardReversals = CardReversals;
Simulations.CardIncrements = CardIncrements;
Simulations.CardFuelConfirmations = CardFuelConfirmations;
Simulations.CardRefunds = CardRefunds;
Simulations.CardAuthentications = CardAuthentications;
Simulations.CardPurchaseSupplements = CardPurchaseSupplements;
Simulations.CardDisputes = CardDisputes;
Simulations.PhysicalCards = PhysicalCards;
Simulations.DigitalWalletTokenRequests = DigitalWalletTokenRequests;
Simulations.PendingTransactions = PendingTransactions;
Simulations.ACHTransfers = ACHTransfers;
Simulations.InboundACHTransfers = InboundACHTransfers;
Simulations.WireTransfers = WireTransfers;
Simulations.InboundWireTransfers = InboundWireTransfers;
Simulations.WireDrawdownRequests = WireDrawdownRequests;
Simulations.InboundWireDrawdownRequests = InboundWireDrawdownRequests;
Simulations.CheckTransfers = CheckTransfers;
Simulations.Checkbooks = Checkbooks;
Simulations.InboundCheckDeposits = InboundCheckDeposits;
Simulations.RealTimePaymentsTransfers = RealTimePaymentsTransfers;
Simulations.InboundRealTimePaymentsTransfers = InboundRealTimePaymentsTransfers;
Simulations.FednowTransfers = FednowTransfers;
Simulations.InboundFednowTransfers = InboundFednowTransfers;
Simulations.CheckDeposits = CheckDeposits;
Simulations.InboundMailItems = InboundMailItems;
Simulations.Entities = Entities;
Simulations.EntityOnboardingSessions = EntityOnboardingSessions;
Simulations.Programs = Programs;
Simulations.AccountStatements = AccountStatements;
Simulations.Exports = Exports;
Simulations.SecurityAuditLogs = SecurityAuditLogs;
Simulations.CardTokens = CardTokens;

export declare namespace Simulations {
  export {
    InterestPayments as InterestPayments,
    type InterestPaymentCreateParams as InterestPaymentCreateParams,
  };

  export {
    AccountRevenuePayments as AccountRevenuePayments,
    type AccountRevenuePaymentCreateParams as AccountRevenuePaymentCreateParams,
  };

  export {
    CardAuthorizations as CardAuthorizations,
    type CardAuthorizationCreateResponse as CardAuthorizationCreateResponse,
    type CardAuthorizationCreateParams as CardAuthorizationCreateParams,
  };

  export {
    CardBalanceInquiries as CardBalanceInquiries,
    type CardBalanceInquiryCreateParams as CardBalanceInquiryCreateParams,
  };

  export {
    CardValidations as CardValidations,
    type CardValidationCreateParams as CardValidationCreateParams,
  };

  export { CardFinancials as CardFinancials, type CardFinancialCreateParams as CardFinancialCreateParams };

  export {
    CardAuthorizationExpirations as CardAuthorizationExpirations,
    type CardAuthorizationExpirationCreateParams as CardAuthorizationExpirationCreateParams,
  };

  export {
    CardSettlements as CardSettlements,
    type CardSettlementCreateParams as CardSettlementCreateParams,
  };

  export { CardReversals as CardReversals, type CardReversalCreateParams as CardReversalCreateParams };

  export { CardIncrements as CardIncrements, type CardIncrementCreateParams as CardIncrementCreateParams };

  export {
    CardFuelConfirmations as CardFuelConfirmations,
    type CardFuelConfirmationCreateParams as CardFuelConfirmationCreateParams,
  };

  export { CardRefunds as CardRefunds, type CardRefundCreateParams as CardRefundCreateParams };

  export {
    CardAuthentications as CardAuthentications,
    type CardAuthenticationCreateParams as CardAuthenticationCreateParams,
    type CardAuthenticationChallengeAttemptsParams as CardAuthenticationChallengeAttemptsParams,
  };

  export {
    CardPurchaseSupplements as CardPurchaseSupplements,
    type CardPurchaseSupplementCreateParams as CardPurchaseSupplementCreateParams,
  };

  export { CardDisputes as CardDisputes, type CardDisputeActionParams as CardDisputeActionParams };

  export {
    PhysicalCards as PhysicalCards,
    type PhysicalCardCreateParams as PhysicalCardCreateParams,
    type PhysicalCardAdvanceShipmentParams as PhysicalCardAdvanceShipmentParams,
  };

  export {
    DigitalWalletTokenRequests as DigitalWalletTokenRequests,
    type DigitalWalletTokenRequestCreateResponse as DigitalWalletTokenRequestCreateResponse,
    type DigitalWalletTokenRequestCreateParams as DigitalWalletTokenRequestCreateParams,
  };

  export { PendingTransactions as PendingTransactions };

  export {
    ACHTransfers as ACHTransfers,
    type ACHTransferCreateNotificationOfChangeParams as ACHTransferCreateNotificationOfChangeParams,
    type ACHTransferReturnParams as ACHTransferReturnParams,
    type ACHTransferSettleParams as ACHTransferSettleParams,
  };

  export {
    InboundACHTransfers as InboundACHTransfers,
    type InboundACHTransferCreateParams as InboundACHTransferCreateParams,
  };

  export { WireTransfers as WireTransfers };

  export {
    InboundWireTransfers as InboundWireTransfers,
    type InboundWireTransferCreateParams as InboundWireTransferCreateParams,
  };

  export {
    WireDrawdownRequests as WireDrawdownRequests,
    type WireDrawdownRequestRefuseParams as WireDrawdownRequestRefuseParams,
  };

  export {
    InboundWireDrawdownRequests as InboundWireDrawdownRequests,
    type InboundWireDrawdownRequestCreateParams as InboundWireDrawdownRequestCreateParams,
  };

  export { CheckTransfers as CheckTransfers };

  export { Checkbooks as Checkbooks };

  export {
    InboundCheckDeposits as InboundCheckDeposits,
    type InboundCheckDepositCreateParams as InboundCheckDepositCreateParams,
    type InboundCheckDepositAdjustmentParams as InboundCheckDepositAdjustmentParams,
  };

  export {
    RealTimePaymentsTransfers as RealTimePaymentsTransfers,
    type RealTimePaymentsTransferCompleteParams as RealTimePaymentsTransferCompleteParams,
  };

  export {
    InboundRealTimePaymentsTransfers as InboundRealTimePaymentsTransfers,
    type InboundRealTimePaymentsTransferCreateParams as InboundRealTimePaymentsTransferCreateParams,
  };

  export {
    FednowTransfers as FednowTransfers,
    type FednowTransferCompleteParams as FednowTransferCompleteParams,
  };

  export {
    InboundFednowTransfers as InboundFednowTransfers,
    type InboundFednowTransferCreateParams as InboundFednowTransferCreateParams,
  };

  export {
    CheckDeposits as CheckDeposits,
    type CheckDepositAdjustmentParams as CheckDepositAdjustmentParams,
    type CheckDepositSubmitParams as CheckDepositSubmitParams,
  };

  export {
    InboundMailItems as InboundMailItems,
    type InboundMailItemCreateParams as InboundMailItemCreateParams,
  };

  export { Entities as Entities, type EntityUpdateValidationParams as EntityUpdateValidationParams };

  export { EntityOnboardingSessions as EntityOnboardingSessions };

  export { Programs as Programs, type ProgramCreateParams as ProgramCreateParams };

  export {
    AccountStatements as AccountStatements,
    type AccountStatementCreateParams as AccountStatementCreateParams,
  };

  export { Exports as Exports, type ExportCreateParams as ExportCreateParams };

  export { SecurityAuditLogs as SecurityAuditLogs };

  export { CardTokens as CardTokens, type CardTokenCreateParams as CardTokenCreateParams };
}
