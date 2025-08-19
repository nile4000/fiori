sap.ui.define([
    "sap/ui/core/util/MockServer"
], function(MockServer) {
    "use strict";

    return {
        init: function() {
            var oMockServer = new MockServer({
                rootUri: "/sap/opu/odata/sap/ZISU_HKN_SRV/"
            });
            oMockServer.simulate("localservice/metadata/metadata.xml", {
                autoRespond: true,
                autoRespondAfter: 500
            });
            oMockServer.start();
        }
    };
});
