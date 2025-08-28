// Records an audit log after a handler runs.
// Usage: audit('PRODUCT_CREATE','Product',(req)=>({entityId: created._id, before:null, after:created}))

const AuditLog = require('../models/AuditLog');

function audit(action, entity, buildSnapshots) {
  return async (req, res, next) => {
    // Temporarily stash the original res.json to intercept payload if needed
    const originalJson = res.json.bind(res);

    res.json = async (body) => {
      try {
        const snap = typeof buildSnapshots === 'function' ? await buildSnapshots(req, body) : {};
        await AuditLog.create({
          userId: req.user?.id, action, entity,
          entityId: snap?.entityId, before: snap?.before, after: snap?.after
        });
      } catch (e) {
        // Do not block response on audit failure; just log it
        console.error('Audit error:', e.message);
      }
      return originalJson(body);
    };

    next();
  };
}

module.exports = { audit };
