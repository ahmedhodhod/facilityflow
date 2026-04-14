import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Types "../types/facility-management";

module {

  // ── Work Order operations ────────────────────────────────────────────────────

  public func createWorkOrder(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    nextId : { var value : Nat },
    caller : Principal,
    input : Types.CreateWorkOrderInput,
  ) : Types.WorkOrder {
    let id = nextId.value;
    nextId.value += 1;
    let now = Time.now();
    let wo : Types.WorkOrder = {
      id;
      title = input.title;
      description = input.description;
      serviceType = input.serviceType;
      category = input.category;
      priority = input.priority;
      status = #pending;
      assignedTechnicianId = null;
      location = input.location;
      assetId = input.assetId;
      dueDate = input.dueDate;
      createdAt = now;
      updatedAt = now;
      completionNotes = null;
      photoUrls = input.photoUrls;
    };
    workOrders.add(id, wo);
    wo;
  };

  public func getWorkOrder(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    id : Types.WorkOrderId,
  ) : ?Types.WorkOrder {
    workOrders.get(id);
  };

  public func updateWorkOrder(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    input : Types.UpdateWorkOrderInput,
  ) : ?Types.WorkOrder {
    switch (workOrders.get(input.id)) {
      case null null;
      case (?existing) {
        let updated : Types.WorkOrder = {
          existing with
          title = switch (input.title) { case (?v) v; case null existing.title };
          description = switch (input.description) { case (?v) v; case null existing.description };
          serviceType = switch (input.serviceType) { case (?v) v; case null existing.serviceType };
          category = switch (input.category) { case (?v) v; case null existing.category };
          priority = switch (input.priority) { case (?v) v; case null existing.priority };
          status = switch (input.status) { case (?v) v; case null existing.status };
          assignedTechnicianId = switch (input.assignedTechnicianId) {
            case (?v) ?v;
            case null existing.assignedTechnicianId;
          };
          location = switch (input.location) { case (?v) v; case null existing.location };
          assetId = switch (input.assetId) { case (?v) ?v; case null existing.assetId };
          dueDate = switch (input.dueDate) { case (?v) ?v; case null existing.dueDate };
          completionNotes = switch (input.completionNotes) { case (?v) ?v; case null existing.completionNotes };
          photoUrls = switch (input.photoUrls) { case (?v) v; case null existing.photoUrls };
          updatedAt = Time.now();
        };
        workOrders.add(input.id, updated);
        ?updated;
      };
    };
  };

  public func deleteWorkOrder(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    id : Types.WorkOrderId,
  ) : Bool {
    switch (workOrders.get(id)) {
      case null false;
      case (?_) {
        workOrders.remove(id);
        true;
      };
    };
  };

  public func listWorkOrders(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
  ) : [Types.WorkOrder] {
    workOrders.values().toArray();
  };

  public func listWorkOrdersByStatus(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    status : Types.WorkOrderStatus,
  ) : [Types.WorkOrder] {
    workOrders.values().filter(func(wo : Types.WorkOrder) : Bool {
      wo.status == status
    }).toArray();
  };

  public func listWorkOrdersByPriority(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    priority : Types.Priority,
  ) : [Types.WorkOrder] {
    workOrders.values().filter(func(wo : Types.WorkOrder) : Bool {
      wo.priority == priority
    }).toArray();
  };

  public func listWorkOrdersByServiceType(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    serviceType : Types.ServiceType,
  ) : [Types.WorkOrder] {
    workOrders.values().filter(func(wo : Types.WorkOrder) : Bool {
      wo.serviceType == serviceType
    }).toArray();
  };

  public func listWorkOrdersByTechnician(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    technicianId : Principal,
  ) : [Types.WorkOrder] {
    workOrders.values().filter(func(wo : Types.WorkOrder) : Bool {
      switch (wo.assignedTechnicianId) {
        case (?tid) Principal.equal(tid, technicianId);
        case null false;
      }
    }).toArray();
  };

  // ── Asset operations ─────────────────────────────────────────────────────────

  public func createAsset(
    assets : Map.Map<Types.AssetId, Types.Asset>,
    nextId : { var value : Nat },
    input : Types.CreateAssetInput,
  ) : Types.Asset {
    let id = nextId.value;
    nextId.value += 1;
    let asset : Types.Asset = {
      id;
      name = input.name;
      assetCode = input.assetCode;
      location = input.location;
      category = input.category;
      lastServiceDate = null;
      serviceHistory = [];
    };
    assets.add(id, asset);
    asset;
  };

  public func getAsset(
    assets : Map.Map<Types.AssetId, Types.Asset>,
    id : Types.AssetId,
  ) : ?Types.Asset {
    assets.get(id);
  };

  public func updateAsset(
    assets : Map.Map<Types.AssetId, Types.Asset>,
    input : Types.UpdateAssetInput,
  ) : ?Types.Asset {
    switch (assets.get(input.id)) {
      case null null;
      case (?existing) {
        let updated : Types.Asset = {
          existing with
          name = switch (input.name) { case (?v) v; case null existing.name };
          assetCode = switch (input.assetCode) { case (?v) v; case null existing.assetCode };
          location = switch (input.location) { case (?v) v; case null existing.location };
          category = switch (input.category) { case (?v) v; case null existing.category };
        };
        assets.add(input.id, updated);
        ?updated;
      };
    };
  };

  public func deleteAsset(
    assets : Map.Map<Types.AssetId, Types.Asset>,
    id : Types.AssetId,
  ) : Bool {
    switch (assets.get(id)) {
      case null false;
      case (?_) {
        assets.remove(id);
        true;
      };
    };
  };

  public func listAssets(
    assets : Map.Map<Types.AssetId, Types.Asset>,
  ) : [Types.Asset] {
    assets.values().toArray();
  };

  public func listAssetsByLocation(
    assets : Map.Map<Types.AssetId, Types.Asset>,
    location : Text,
  ) : [Types.Asset] {
    assets.values().filter(func(a : Types.Asset) : Bool {
      a.location == location
    }).toArray();
  };

  public func listAssetsByCategory(
    assets : Map.Map<Types.AssetId, Types.Asset>,
    category : Types.ServiceCategory,
  ) : [Types.Asset] {
    assets.values().filter(func(a : Types.Asset) : Bool {
      a.category == category
    }).toArray();
  };

  public func addServiceRecord(
    assets : Map.Map<Types.AssetId, Types.Asset>,
    assetId : Types.AssetId,
    record : Types.ServiceRecord,
  ) : ?Types.Asset {
    switch (assets.get(assetId)) {
      case null null;
      case (?existing) {
        let updated : Types.Asset = {
          existing with
          lastServiceDate = ?record.date;
          serviceHistory = existing.serviceHistory.concat([record]);
        };
        assets.add(assetId, updated);
        ?updated;
      };
    };
  };

  // ── Message operations ────────────────────────────────────────────────────────

  public func createMessage(
    messages : Map.Map<Types.MessageId, Types.Message>,
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    nextId : { var value : Nat },
    caller : Principal,
    senderName : Text,
    input : Types.CreateMessageInput,
  ) : Types.Message {
    // verify work order exists
    switch (workOrders.get(input.workOrderId)) {
      case null Runtime.trap("Work order not found");
      case (?_) {};
    };
    let id = nextId.value;
    nextId.value += 1;
    let msg : Types.Message = {
      id;
      workOrderId = input.workOrderId;
      senderId = caller;
      senderName;
      content = input.content;
      timestamp = Time.now();
    };
    messages.add(id, msg);
    msg;
  };

  public func listMessagesByWorkOrder(
    messages : Map.Map<Types.MessageId, Types.Message>,
    workOrderId : Types.WorkOrderId,
  ) : [Types.Message] {
    messages.values().filter(func(m : Types.Message) : Bool {
      m.workOrderId == workOrderId
    }).toArray();
  };

  public func deleteMessage(
    messages : Map.Map<Types.MessageId, Types.Message>,
    caller : Principal,
    id : Types.MessageId,
  ) : Bool {
    switch (messages.get(id)) {
      case null false;
      case (?msg) {
        if (not Principal.equal(msg.senderId, caller)) {
          Runtime.trap("Unauthorized: can only delete your own messages");
        };
        messages.remove(id);
        true;
      };
    };
  };

  // ── User profile operations ───────────────────────────────────────────────────

  public func getUserProfile(
    userProfiles : Map.Map<Principal, Types.UserProfile>,
    userId : Principal,
  ) : ?Types.UserProfile {
    userProfiles.get(userId);
  };

  public func saveUserProfile(
    userProfiles : Map.Map<Principal, Types.UserProfile>,
    profile : Types.UserProfile,
  ) : () {
    userProfiles.add(profile.id, profile);
  };

  public func listUserProfiles(
    userProfiles : Map.Map<Principal, Types.UserProfile>,
  ) : [Types.UserProfile] {
    userProfiles.values().toArray();
  };

  // ── Seed data ─────────────────────────────────────────────────────────────────

  public func seedSampleData(
    workOrders : Map.Map<Types.WorkOrderId, Types.WorkOrder>,
    assets : Map.Map<Types.AssetId, Types.Asset>,
    messages : Map.Map<Types.MessageId, Types.Message>,
    nextWorkOrderId : { var value : Nat },
    nextAssetId : { var value : Nat },
    nextMessageId : { var value : Nat },
  ) : () {
    let now = Time.now();
    let demoUser = Principal.fromText("2vxsx-fae"); // anonymous principal as placeholder

    // Seed assets
    let asset1 : Types.Asset = {
      id = nextAssetId.value;
      name = "HVAC Unit A1";
      assetCode = "HVAC-A1";
      location = "Building A - Floor 1";
      category = #hvac;
      lastServiceDate = null;
      serviceHistory = [];
    };
    assets.add(nextAssetId.value, asset1);
    nextAssetId.value += 1;

    let asset2 : Types.Asset = {
      id = nextAssetId.value;
      name = "Fire Panel B2";
      assetCode = "FIRE-B2";
      location = "Building B - Floor 2";
      category = #fireSafety;
      lastServiceDate = null;
      serviceHistory = [];
    };
    assets.add(nextAssetId.value, asset2);
    nextAssetId.value += 1;

    let asset3 : Types.Asset = {
      id = nextAssetId.value;
      name = "Generator C1";
      assetCode = "ELEC-C1";
      location = "Building C - Basement";
      category = #electrical;
      lastServiceDate = null;
      serviceHistory = [];
    };
    assets.add(nextAssetId.value, asset3);
    nextAssetId.value += 1;

    // Seed work orders — hard services
    let seedOrders : [(Text, Text, Types.ServiceType, Types.ServiceCategory, Types.Priority, Text)] = [
      // HVAC
      ("HVAC Filter Replacement", "Replace air filters in all HVAC units on Floor 1", #hard, #hvac, #medium, "Building A - Floor 1"),
      ("AC Unit Not Cooling", "Air conditioning unit in conference room is not cooling properly", #hard, #hvac, #urgent, "Building A - Floor 3"),
      // Plumbing
      ("Leaking Pipe in Restroom", "Water leak detected under sink in men's restroom", #hard, #plumbing, #high, "Building B - Floor 2"),
      ("Blocked Drain", "Floor drain in kitchen is blocked and slow to clear", #hard, #plumbing, #medium, "Building A - Kitchen"),
      // Electrical
      ("Circuit Breaker Trip", "Circuit breaker tripping intermittently in server room", #hard, #electrical, #urgent, "Building C - Server Room"),
      ("Light Fixture Replacement", "Fluorescent light fixture flickering in open plan office", #hard, #electrical, #low, "Building A - Floor 2"),
      // Fire Safety
      ("Fire Extinguisher Inspection", "Annual inspection of all fire extinguishers due", #hard, #fireSafety, #high, "Building B - All Floors"),
      ("Smoke Detector Test", "Monthly smoke detector test required in east wing", #hard, #fireSafety, #medium, "Building A - East Wing"),
      // Cleaning
      ("Deep Clean Cafeteria", "Weekly deep clean of cafeteria required", #soft, #cleaning, #medium, "Building A - Cafeteria"),
      ("Office Carpet Cleaning", "Quarterly carpet clean for executive offices", #soft, #cleaning, #low, "Building B - Executive Floor"),
      // Grounds
      ("Lawn Mowing", "Weekly lawn mowing for front grounds", #soft, #grounds, #low, "External Grounds"),
      ("Car Park Sweeping", "Bi-weekly sweeping of car park areas", #soft, #grounds, #low, "Car Park"),
      // Security
      ("CCTV Camera Check", "Monthly check of all CCTV cameras for functionality", #soft, #security, #medium, "All Buildings"),
      ("Access Control Audit", "Review of access card permissions quarterly", #soft, #security, #high, "Building A - Server Room"),
      // Catering
      ("Vending Machine Restock", "Restock vending machines on floors 2 and 3", #soft, #catering, #low, "Building A - Floors 2-3"),
      ("Kitchen Equipment Service", "Annual service of commercial kitchen equipment", #soft, #catering, #medium, "Building A - Kitchen"),
    ];

    for ((title, description, serviceType, category, priority, location) in seedOrders.values()) {
      let wo : Types.WorkOrder = {
        id = nextWorkOrderId.value;
        title;
        description;
        serviceType;
        category;
        priority;
        status = #pending;
        assignedTechnicianId = null;
        location;
        assetId = null;
        dueDate = null;
        createdAt = now;
        updatedAt = now;
        completionNotes = null;
        photoUrls = [];
      };
      workOrders.add(nextWorkOrderId.value, wo);
      nextWorkOrderId.value += 1;
    };

    // Seed a couple of messages on work order 1
    let msg1 : Types.Message = {
      id = nextMessageId.value;
      workOrderId = 1;
      senderId = demoUser;
      senderName = "Facility Manager";
      content = "Please prioritise this — filters are overdue by 2 weeks.";
      timestamp = now;
    };
    messages.add(nextMessageId.value, msg1);
    nextMessageId.value += 1;

    let msg2 : Types.Message = {
      id = nextMessageId.value;
      workOrderId = 1;
      senderId = demoUser;
      senderName = "Technician";
      content = "Parts ordered. Will complete by end of week.";
      timestamp = now;
    };
    messages.add(nextMessageId.value, msg2);
    nextMessageId.value += 1;
  };
};
