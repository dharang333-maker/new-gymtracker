const express = require('express');
const router = express.Router();
const {
    getMembers,
    searchMembers,
    createMember,
    updateMember,
    deleteMember
} = require('../controllers/memberController');

router.get('/', getMembers);
router.get('/search', searchMembers);
router.post('/', createMember);
router.put('/:id', updateMember);
router.delete('/:id', deleteMember);

module.exports = router;
