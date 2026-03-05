"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderStatus = exports.NotificationEvent = exports.ProfileClass = exports.ProfileState = void 0;
var ProfileState;
(function (ProfileState) {
    ProfileState["AVAILABLE"] = "AVAILABLE";
    ProfileState["DOWNLOADED"] = "DOWNLOADED";
    ProfileState["INSTALLED"] = "INSTALLED";
    ProfileState["ENABLED"] = "ENABLED";
    ProfileState["DISABLED"] = "DISABLED";
    ProfileState["DELETED"] = "DELETED";
})(ProfileState || (exports.ProfileState = ProfileState = {}));
var ProfileClass;
(function (ProfileClass) {
    ProfileClass["TEST"] = "test";
    ProfileClass["PROVISIONING"] = "provisioning";
    ProfileClass["OPERATIONAL"] = "operational";
})(ProfileClass || (exports.ProfileClass = ProfileClass = {}));
var NotificationEvent;
(function (NotificationEvent) {
    NotificationEvent["INSTALL"] = "install";
    NotificationEvent["ENABLE"] = "enable";
    NotificationEvent["DISABLE"] = "disable";
    NotificationEvent["DELETE"] = "delete";
})(NotificationEvent || (exports.NotificationEvent = NotificationEvent = {}));
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["RELEASED"] = "RELEASED";
    OrderStatus["DOWNLOADED"] = "DOWNLOADED";
    OrderStatus["INSTALLED"] = "INSTALLED";
    OrderStatus["ERROR"] = "ERROR";
    OrderStatus["REVOKED"] = "REVOKED";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
//# sourceMappingURL=profile-state.enum.js.map