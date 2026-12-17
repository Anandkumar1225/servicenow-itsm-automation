(function executeRule(current, previous) {
    var userId = new IncidentAssigner().getLeastBusyMember(current.getValue('assignment_group'));
    if (userId) {
        current.setValue('assigned_to', userId);
    }
})(current, previous);