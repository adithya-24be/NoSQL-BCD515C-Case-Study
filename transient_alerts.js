// Run with: mongosh < transient_alerts.js
use transient_db
db.dropDatabase()
db.createCollection('alerts')
db.alerts.insertOne({ alertId: 1001, objectId: 'OBJ01', time: ISODate('2026-12-11T17:05:00Z'), band: 'g', mag: 15.82, class: 'RR Lyrae', rb: 0.97, location: { type: 'Point', coordinates: [85.92817, -19.87042] }, crossmatch: { catalog: 'VSX', type: 'RRAB' } })
db.alerts.insertMany([
  { alertId: 1002, objectId: 'OBJ02', time: ISODate('2026-12-11T17:21:00Z'), band: 'r', mag: 13.4, class: 'Mira', rb: 0.95, location: { type: 'Point', coordinates: [81.35888, -18.79314] }, crossmatch: { catalog: 'VSX', type: 'M' } },
  { alertId: 1003, objectId: 'OBJ03', time: ISODate('2026-12-11T18:02:00Z'), band: 'g', mag: 16.91, class: 'Eclipsing binary', rb: 0.93, location: { type: 'Point', coordinates: [-94.88721, -19.65414] }, crossmatch: { catalog: 'VSX', type: 'EW' } },
  { alertId: 1004, objectId: 'OBJ04', time: ISODate('2026-12-11T18:40:00Z'), band: 'g', mag: 18.72, class: 'SN candidate', rb: 0.91, location: { type: 'Point', coordinates: [6.42720, 2.15610] }, host: { name: 'PGC3293383', distance_Mpc: 20.0 } },
  { alertId: 1005, objectId: 'OBJ05', time: ISODate('2026-12-12T17:11:00Z'), band: 'r', mag: 19.64, class: 'SN candidate', rb: 0.88, location: { type: 'Point', coordinates: [-19.57990, 13.82609] }, host: { name: 'PGC1441580', distance_Mpc: 21.4 } },
  { alertId: 1006, objectId: 'OBJ01', time: ISODate('2026-12-12T17:30:00Z'), band: 'g', mag: 16.35, class: 'RR Lyrae', rb: 0.96, location: { type: 'Point', coordinates: [85.92817, -19.87042] }, crossmatch: { catalog: 'VSX', type: 'RRAB' } },
  { alertId: 1007, objectId: 'OBJ06', time: ISODate('2026-12-12T18:15:00Z'), band: 'r', mag: 20.1, class: 'Bogus', rb: 0.12, location: { type: 'Point', coordinates: [-78.80000, 12.40000] } },
  { alertId: 1008, objectId: 'OBJ04', time: ISODate('2026-12-12T18:52:00Z'), band: 'g', mag: 17.95, class: 'SN candidate', rb: 0.94, location: { type: 'Point', coordinates: [6.42720, 2.15610] }, host: { name: 'PGC3293383', distance_Mpc: 20.0 } },
  { alertId: 1009, objectId: 'OBJ07', time: ISODate('2026-12-13T17:02:00Z'), band: 'r', mag: 18.2, class: 'SN candidate', rb: 0.86, location: { type: 'Point', coordinates: [-142.94773, -1.34808] }, host: { name: 'UGC01945', distance_Mpc: 22.8 } },
  { alertId: 1010, objectId: 'OBJ08', time: ISODate('2026-12-13T17:45:00Z'), band: 'g', mag: 17.55, class: 'Eclipsing binary', rb: 0.92, location: { type: 'Point', coordinates: [46.37425, -18.58792] }, crossmatch: { catalog: 'VSX', type: 'EW' } },
  { alertId: 1011, objectId: 'OBJ09', time: ISODate('2026-12-13T18:20:00Z'), band: 'i', mag: 19.05, class: 'Unclassified', rb: 0.79, location: { type: 'Point', coordinates: [50.45000, -5.12000] } },
  { alertId: 1012, objectId: 'OBJ04', time: ISODate('2026-12-13T19:01:00Z'), band: 'g', mag: 17.31, class: 'SN candidate', rb: 0.96, location: { type: 'Point', coordinates: [6.42720, 2.15610] }, host: { name: 'PGC3293383', distance_Mpc: 20.0 } }
])
db.alerts.countDocuments()
db.alerts.find(
  { class: 'SN candidate', mag: { $lt: 19 }, rb: { $gt: 0.8 } },
  { _id: 0, objectId: 1, mag: 1, rb: 1, 'host.name': 1 }
).sort({ mag: 1 })
db.alerts.aggregate([
  { $match: { rb: { $gt: 0.5 } } },
  { $group: { _id: '$class', alerts: { $sum: 1 }, brightest: { $min: '$mag' } } },
  { $sort: { alerts: -1, _id: 1 } }
])
db.alerts.createIndex({ location: '2dsphere' })
db.alerts.find(
  { location: { $geoWithin: { $centerSphere: [[85.92817, -19.87042], (5/3600) * Math.PI/180] } } },
  { _id: 0, alertId: 1, objectId: 1, class: 1, mag: 1 }
)
const s = db.alerts.find({ location: { $geoWithin: { $centerSphere: [[85.92817, -19.87042], (5/3600) * Math.PI/180] } } }).explain('executionStats').executionStats;
({ returned: s.nReturned, docsExamined: s.totalDocsExamined, keysExamined: s.totalKeysExamined, stage: s.executionStages.stage, inputStage: s.executionStages.inputStage.stage })
