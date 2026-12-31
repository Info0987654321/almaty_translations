// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (c) 2026, Almaty Healthcare (https://healthcare.almaty.one)
// For license information, please see license.txt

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
