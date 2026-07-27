/* ===========================================================================
   data/checklists.js — which document groups apply to which matter type.

   Groups are shared and each is defined once, in i18n under
   `checklistGroups.<id>.{title,items}`. A transaction and a financing both
   want the corporate constitutional documents, and two copies of that list is
   how they end up disagreeing.
   =========================================================================== */

export const checklists = {
  transaction:  ['corporate', 'financial', 'contracts', 'property', 'people', 'ip', 'disputes', 'regulatory'],
  financing:    ['corporate', 'financial', 'security', 'contracts', 'property', 'regulatory'],
  dispute:      ['claim', 'correspondence', 'chronology', 'witnesses', 'quantum', 'insurance'],
  arbitration:  ['claim', 'correspondence', 'chronology', 'witnesses', 'quantum', 'award'],
  project:      ['claim', 'programme', 'siteRecords', 'correspondence', 'quantum', 'contracts'],
  employment:   ['people', 'correspondence', 'policies', 'claim'],
  regulator:    ['corporate', 'regulatory', 'correspondence', 'financial'],
  succession:   ['personal', 'assets', 'family', 'existing'],
};

export const MATTER_KEYS = Object.keys(checklists);

export const groupsFor = (matter) => checklists[matter] || [];
