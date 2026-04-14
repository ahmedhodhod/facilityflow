import CommonTypes "common";

module {
  public type Timestamp = CommonTypes.Timestamp;
  public type WorkOrderId = CommonTypes.WorkOrderId;
  public type AssetId = CommonTypes.AssetId;
  public type MessageId = CommonTypes.MessageId;

  public type ServiceType = {
    #hard;
    #soft;
  };

  public type ServiceCategory = {
    // Hard services
    #hvac;
    #plumbing;
    #electrical;
    #fireSafety;
    // Soft services
    #cleaning;
    #grounds;
    #security;
    #catering;
  };

  public type Priority = {
    #low;
    #medium;
    #high;
    #urgent;
  };

  public type WorkOrderStatus = {
    #pending;
    #inProgress;
    #completed;
    #cancelled;
  };

  public type WorkOrder = {
    id : WorkOrderId;
    title : Text;
    description : Text;
    serviceType : ServiceType;
    category : ServiceCategory;
    priority : Priority;
    status : WorkOrderStatus;
    assignedTechnicianId : ?Principal;
    location : Text;
    assetId : ?AssetId;
    dueDate : ?Timestamp;
    createdAt : Timestamp;
    updatedAt : Timestamp;
    completionNotes : ?Text;
    photoUrls : [Text];
  };

  public type CreateWorkOrderInput = {
    title : Text;
    description : Text;
    serviceType : ServiceType;
    category : ServiceCategory;
    priority : Priority;
    location : Text;
    assetId : ?AssetId;
    dueDate : ?Timestamp;
    photoUrls : [Text];
  };

  public type UpdateWorkOrderInput = {
    id : WorkOrderId;
    title : ?Text;
    description : ?Text;
    serviceType : ?ServiceType;
    category : ?ServiceCategory;
    priority : ?Priority;
    status : ?WorkOrderStatus;
    assignedTechnicianId : ?Principal;
    location : ?Text;
    assetId : ?AssetId;
    dueDate : ?Timestamp;
    completionNotes : ?Text;
    photoUrls : ?[Text];
  };

  public type ServiceRecord = {
    date : Timestamp;
    workOrderId : WorkOrderId;
    notes : Text;
    technicianId : Principal;
  };

  public type Asset = {
    id : AssetId;
    name : Text;
    assetCode : Text;
    location : Text;
    category : ServiceCategory;
    lastServiceDate : ?Timestamp;
    serviceHistory : [ServiceRecord];
  };

  public type CreateAssetInput = {
    name : Text;
    assetCode : Text;
    location : Text;
    category : ServiceCategory;
  };

  public type UpdateAssetInput = {
    id : AssetId;
    name : ?Text;
    assetCode : ?Text;
    location : ?Text;
    category : ?ServiceCategory;
  };

  public type Message = {
    id : MessageId;
    workOrderId : WorkOrderId;
    senderId : Principal;
    senderName : Text;
    content : Text;
    timestamp : Timestamp;
  };

  public type CreateMessageInput = {
    workOrderId : WorkOrderId;
    content : Text;
  };

  public type UserRole = {
    #admin;
    #technician;
    #supervisor;
    #requester;
  };

  public type UserProfile = {
    id : Principal;
    name : Text;
    role : UserRole;
    assignedWorkOrderIds : [WorkOrderId];
  };
};
