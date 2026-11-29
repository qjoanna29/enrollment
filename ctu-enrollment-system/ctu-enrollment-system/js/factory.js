/* =========================================================
   FACTORY PATTERN
   One place that knows how to build every kind of record.
   Usage: EntityFactory.create('student', {...})
          EntityFactory.student({...})
   ========================================================= */
const EntityFactory = {
  student(d){
    return {
      id: uid('usr'), role:'student',
      username: d.username, password: d.password || 'Student@123', name: d.name,
      studentNo: d.studentNo || genStudentNo(),
      program: d.program, yearLevel: d.yearLevel || 1,
      gender: d.gender || '', birthdate: d.birthdate || '',
      contact: d.contact || '', address: d.address || '',
      status: 'active', createdAt: nowISO()
    };
  },
  admin(d){
    return {
      id: uid('usr'), role:'admin',
      username: d.username, password: d.password, name: d.name,
      position: d.position || 'Administrator', createdAt: nowISO()
    };
  },
  course(d){
    return {
      id: uid('crs'), code: d.code, title: d.title, units: d.units,
      program: d.program, yearLevel: d.yearLevel, semester: d.semester || '1st',
      schedule: d.schedule, room: d.room, slots: d.slots, enrolledIds: []
    };
  },
  program(d){
    return { id: uid('prog'), code: d.code, name: d.name };
  },
  enrollment(d){
    return {
      id: uid('enr'), studentId: d.studentId,
      schoolYear: d.schoolYear || SCHOOL_YEAR, semester: d.semester || CURRENT_SEM,
      courseIds: d.courseIds, totalUnits: d.totalUnits,
      status: 'pending', dateSubmitted: nowISO(), dateProcessed: null, remarks: ''
    };
  },
  announcement(d){
    return { id: uid('ann'), title: d.title, body: d.body, date: nowISO() };
  },
  // Generic entry point: pick the right builder by name
  create(type, data){
    const builders = ['student','admin','course','program','enrollment','announcement'];
    if(!builders.includes(type)) throw new Error('EntityFactory: unknown type "' + type + '"');
    return this[type](data || {});
  }
};
