$(document).on("app_ready", function() {
    const orig = frappe.ui.Tree.prototype.make_node_element;
    frappe.ui.Tree.prototype.make_node_element = function(node) {
        const el = orig.apply(this, arguments);
        if (this.doctype === "Account" && node.label) {
            el.find(".tree-label").text(__(node.label));
        }
        return el;
    };
});
