import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Types "types/facility-management";
import FacilityMixin "mixins/facility-management-api";
import FacilityLib "lib/facility-management";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let workOrders = Map.empty<Types.WorkOrderId, Types.WorkOrder>();
  let assets = Map.empty<Types.AssetId, Types.Asset>();
  let messages = Map.empty<Types.MessageId, Types.Message>();
  let userProfiles = Map.empty<Principal, Types.UserProfile>();

  let nextWorkOrderId = { var value : Nat = 1 };
  let nextAssetId = { var value : Nat = 1 };
  let nextMessageId = { var value : Nat = 1 };

  // Seed sample data on first deploy (only if empty)
  if (workOrders.isEmpty()) {
    FacilityLib.seedSampleData(
      workOrders,
      assets,
      messages,
      nextWorkOrderId,
      nextAssetId,
      nextMessageId,
    );
  };

  include FacilityMixin(
    accessControlState,
    workOrders,
    assets,
    messages,
    userProfiles,
    nextWorkOrderId,
    nextAssetId,
    nextMessageId,
  );
};
