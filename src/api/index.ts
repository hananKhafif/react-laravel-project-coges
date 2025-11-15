import axiosClient from './axiosClient'

export async function testApi() {
	try {
		const res = await axiosClient.get('/api/test')
		return res.data
	} catch (error) {
		throw error
	}
}

 export async function loginApi(credentials) {
	try {
 		const res = await axiosClient.post('/api/login', credentials)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function logoutApi() {
	try {
		const res = await axiosClient.post('/api/logout')
		try { localStorage.removeItem('auth_token') } catch (e) {}
		return res.data
	} catch (error) {
		throw error
	}
}

export async function getCurrentUser() {
	try {
		const res = await axiosClient.get('/api/user')
		return res.data
	} catch (error) {
		throw error
	}
}

 export async function getEmployees(params = {}) {
	try {
		const res = await axiosClient.get('/api/employees', { params })
		return res.data
	} catch (error) {
		throw error
	}
}

export async function getEmployee(id) {
	try {
		const res = await axiosClient.get(`/api/employees/${id}`)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function createEmployee(payload) {
	try {
		const res = await axiosClient.post('/api/employees', payload)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function updateEmployee(id, payload) {
	try {
		const res = await axiosClient.put(`/api/employees/${id}`, payload)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function deleteEmployee(id) {
	try {
		const res = await axiosClient.delete(`/api/employees/${id}`)
		return res.data
	} catch (error) {
		throw error
	}
}

 
export async function getLeaves(params = {}) {
	try {
		const res = await axiosClient.get('/api/conges', { params })
		return res.data
	} catch (error) {
		throw error
	}
}

export async function getLeave(id) {
	try {
		const res = await axiosClient.get(`/api/conges/${id}`)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function createLeave(payload) {
	try {
		const res = await axiosClient.post('/api/conges', payload)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function updateLeaveStatus(id, statusPayload) {
	try {
		const res = await axiosClient.put(`/api/conges/${id}/status`, statusPayload)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function cancelLeave(id) {
	try {
		const res = await axiosClient.delete(`/api/conges/${id}`)
		return res.data
	} catch (error) {
		throw error
	}
}

 
export async function getDepartments(params = {}) {
	try {
		const res = await axiosClient.get('/api/departements', { params })
		return res.data
	} catch (error) {
		throw error
	}
}

export async function createDepartment(payload) {
	try {
		const res = await axiosClient.post('/api/departements', payload)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function updateDepartment(id, payload) {
	try {
		const res = await axiosClient.put(`/api/departements/${id}`, payload)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function deleteDepartment(id) {
	try {
		const res = await axiosClient.delete(`/api/departements/${id}`)
		return res.data
	} catch (error) {
		throw error
	}
}

 
export async function getHolidays(params = {}) {
	try {
		const res = await axiosClient.get('/api/holidays', { params })
		return res.data
	} catch (error) {
		throw error
	}
}

export async function createHoliday(payload) {
	try {
		const res = await axiosClient.post('/api/holidays', payload)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function updateHoliday(id, payload) {
	try {
		const res = await axiosClient.put(`/api/holidays/${id}`, payload)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function deleteHoliday(id) {
	try {
		const res = await axiosClient.delete(`/api/holidays/${id}`)
		return res.data
	} catch (error) {
		throw error
	}
}

 
export async function getRapports(params = {}) {
	try {
		const res = await axiosClient.get('/api/rapports', { params })
		return res.data
	} catch (error) {
		throw error
	}
}

export async function createRapport(payload) {
	try {
		const res = await axiosClient.post('/api/rapports', payload)
		return res.data
	} catch (error) {
		throw error
	}
}

export async function deleteRapport(id) {
	try {
		const res = await axiosClient.delete(`/api/rapports/${id}`)
		return res.data
	} catch (error) {
		throw error
	}
}

 
export async function getNotifications(params = {}) {
	try {
		const res = await axiosClient.get('/api/notifications', { params })
		return res.data
	} catch (error) {
		throw error
	}
}

export async function markAllNotificationsAsRead() {
	try {
		const res = await axiosClient.post('/api/notifications/mark-all-read')
		return res.data
	} catch (error) {
		throw error
	}
}

 
const api = {
	testApi,
	loginApi,
	logoutApi,
	getCurrentUser,
	getEmployees,
	getEmployee,
	createEmployee,
	updateEmployee,
	deleteEmployee,
	getLeaves,
	getLeave,
	createLeave,
	updateLeaveStatus,
	cancelLeave,
	getDepartments,
	createDepartment,
	updateDepartment,
	deleteDepartment,
	getHolidays,
	createHoliday,
	updateHoliday,
	deleteHoliday,
	getRapports,
	createRapport,
	deleteRapport,
	getNotifications,
	markAllNotificationsAsRead,
}

export default api

 