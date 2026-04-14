import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/facility-management";
import FacilityLib "../lib/facility-management";

mixin (
  accessControlState : AccessControl.AccessControlState,
  workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
  assets : Map.Map<Types.AssetId, Types.Asset>,
  messages : Map.Map<Types.MessageId, Types.Message>,
  userProfiles : Map.Map<Principal, Types.UserProfile>,
  nextWorkOrderId : { var value : Nat },
  nextAssetId : { var value : Nat },
  nextMessageId : { var value : Nat },
) {

  // ── Work Orders ──────────────────────────────────────────────────────────────

  public shared ({ caller }) func createWorkOrder(input : Types.CreateWorkOrderInput) : async Types.WorkOrder {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to create work orders");
    };
    FacilityLib.createWorkOrder(workOrders, nextWorkOrderId, caller, input);
  };

  public query func getWorkOrder(id : Types.WorkOrderId) : async ?Types.WorkOrder {
    FacilityLib.getWorkOrder(workOrders, id);
  };

  public shared ({ caller }) func updateWorkOrder(input : Types.UpdateWorkOrderInput) : async ?Types.WorkOrder {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to update work orders");
    };
    FacilityLib.updateWorkOrder(workOrders, input);
  };

  public shared ({ caller }) func deleteWorkOrder(id : Types.WorkOrderId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: only admins can delete work orders");
    };
    FacilityLib.deleteWorkOrder(workOrders, id);
  };

  public query func listWorkOrders() : async [Types.WorkOrder] {
    FacilityLib.listWorkOrders(workOrders);
  };

  public query func listWorkOrdersByStatus(status : Types.WorkOrderStatus) : async [Types.WorkOrder] {
    FacilityLib.listWorkOrdersByStatus(workOrders, status);
  };

  public query func listWorkOrdersByPriority(priority : Types.Priority) : async [Types.WorkOrder] {
    FacilityLib.listWorkOrdersByPriority(workOrders, priority);
  };

  public query func listWorkOrdersByServiceType(serviceType : Types.ServiceType) : async [Types.WorkOrder] {
    FacilityLib.listWorkOrdersByServiceType(workOrders, serviceType);
  };

  public query func listWorkOrdersByTechnician(technicianId : Principal) : async [Types.WorkOrder] {
    FacilityLib.listWorkOrdersByTechnician(workOrders, technicianId);
  };

  // ── Assets ───────────────────────────────────────────────────────────────────

  public shared ({ caller }) func createAsset(input : Types.CreateAssetInput) : async Types.Asset {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to create assets");
    };
    FacilityLib.createAsset(assets, nextAssetId, input);
  };

  public query func getAsset(id : Types.AssetId) : async ?Types.Asset {
    FacilityLib.getAsset(assets, id);
  };

  public shared ({ caller }) func updateAsset(input : Types.UpdateAssetInput) : async ?Types.Asset {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to update assets");
    };
    FacilityLib.updateAsset(assets, input);
  };

  public shared ({ caller }) func deleteAsset(id : Types.AssetId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: only admins can delete assets");
    };
    FacilityLib.deleteAsset(assets, id);
  };

  public query func listAssets() : async [Types.Asset] {
    FacilityLib.listAssets(assets);
  };

  public query func listAssetsByLocation(location : Text) : async [Types.Asset] {
    FacilityLib.listAssetsByLocation(assets, location);
  };

  public query func listAssetsByCategory(category : Types.ServiceCategory) : async [Types.Asset] {
    FacilityLib.listAssetsByCategory(assets, category);
  };

  public shared ({ caller }) func addServiceRecord(assetId : Types.AssetId, record : Types.ServiceRecord) : async ?Types.Asset {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to add service records");
    };
    FacilityLib.addServiceRecord(assets, assetId, record);
  };

  // ── Messages ─────────────────────────────────────────────────────────────────

  public shared ({ caller }) func createMessage(input : Types.CreateMessageInput) : async Types.Message {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to send messages");
    };
    let senderName = switch (userProfiles.get(caller)) {
      case (?profile) profile.name;
      case null caller.toText();
    };
    FacilityLib.createMessage(messages, workOrders, nextMessageId, caller, senderName, input);
  };

  public query func listMessagesByWorkOrder(workOrderId : Types.WorkOrderId) : async [Types.Message] {
    FacilityLib.listMessagesByWorkOrder(messages, workOrderId);
  };

  public shared ({ caller }) func deleteMessage(id : Types.MessageId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to delete messages");
    };
    FacilityLib.deleteMessage(messages, caller, id);
  };

  // ── User Profiles ─────────────────────────────────────────────────────────────

  public query ({ caller }) func getCallerUserProfile() : async ?Types.UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in");
    };
    FacilityLib.getUserProfile(userProfiles, caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : Types.UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in");
    };
    // Ensure profile id matches caller
    let sanitized : Types.UserProfile = { profile with id = caller };
    FacilityLib.saveUserProfile(userProfiles, sanitized);
  };

  public query ({ caller }) func getUserProfile(userId : Principal) : async ?Types.UserProfile {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: can only view your own profile");
    };
    FacilityLib.getUserProfile(userProfiles, userId);
  };

  public query ({ caller }) func listUserProfiles() : async [Types.UserProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: only admins can list all user profiles");
    };
    FacilityLib.listUserProfiles(userProfiles);
  };
};
