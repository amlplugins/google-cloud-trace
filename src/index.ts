/**
 * @amlplugins/google-cloud-trace
 *
 * Thin namespaced re-export of the native @google-cloud/trace-agent SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Cloud Trace agent.
 */

import * as _sdk from "@google-cloud/trace-agent";
export * from "@google-cloud/trace-agent";
export { _sdk as sdk };
export default _sdk;
