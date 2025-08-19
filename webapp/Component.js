sap.ui.define([
        "sap/ui/core/UIComponent",
        "sap/ui/Device",
        "ZIPK/hkn/model/models",
        "ZIPK/hkn/localservice/mockserver"
], function (UIComponent, Device, models, mockserver) {
	"use strict";

	return UIComponent.extend("ZIPK.hkn.Component", {

		metadata: {
			manifest: "json"
		},

		/**
		 * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
		 * @public
		 * @override
		 */
                init: function () {
                        mockserver.init();

                        // call the base component's init function
                        UIComponent.prototype.init.apply(this, arguments);

                        // enable routing
                        this.getRouter().initialize();

                        // set the device model
                        this.setModel(models.createDeviceModel(), "device");
                        this.setModel(models.createViewModel(), "view");
                }
        });
});