<<<<<<< HEAD
/** A student on the roster who no longer has an Enrollment. */
=======
/** A learner on the roster who no longer has a place on the course. */
>>>>>>> 3fbf12327211607498eedc73306a7fdf1a0199bc
export function isLapsed(student: { enrollmentId: number | null }): boolean {
  return student.enrollmentId === null;
}
