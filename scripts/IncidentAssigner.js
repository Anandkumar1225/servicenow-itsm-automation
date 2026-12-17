var IncidentAssigner = Class.create();
IncidentAssigner.prototype = {
    initialize: function() {},

    getLeastBusyMember: function(groupId) {
        var member = new GlideRecord('sys_user_grmember');
        member.addQuery('group', groupId);
        member.addQuery('user.active', true);
        member.query();

        var bestUser = '';
        var lowest = -1;

        while (member.next()) {
            var userId = member.getValue('user');
            var count = new GlideAggregate('incident');
            count.addQuery('assigned_to', userId);
            count.addActiveQuery();
            count.addAggregate('COUNT');
            count.query();

            var open = count.next() ? parseInt(count.getAggregate('COUNT'), 10) : 0;
            if (lowest === -1 || open < lowest) {
                lowest = open;
                bestUser = userId;
            }
        }
        return bestUser;
    },

    type: 'IncidentAssigner'
};