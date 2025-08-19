sap.ui.define([
        "sap/ui/core/mvc/Controller",
        "sap/m/MessageToast"
], function (Controller, MessageToast) {
        "use strict";

        return Controller.extend("ZIPK.hkn.controller.Main", {
                onValueHelpProject: function () {
                        MessageToast.show("Projektsuche");
                },

                onValueHelpMetering: function () {
                        MessageToast.show("Messpunktsuche");
                },

                onSearch: function () {
                        MessageToast.show("Suche gestartet");
                },

                onOpenSap: function () {
                        MessageToast.show("SAP anzeigen");
                }
        });
});