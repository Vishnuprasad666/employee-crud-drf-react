import base_url from "./base_url"
import commonApi from "./commonApi"

export const addEmployeeApi = async (data) => {
    const header = { "Content-Type": "multipart/form-data" }
    return await commonApi(`${base_url}/api/employees/`, "POST", data, header)
}

export const getAllEmployeesApi = async () => {
    return await commonApi(`${base_url}/api/employees/`, "GET", "", "")
}

export const deleteEmployeeApi = async (id) => {
    return await commonApi(`${base_url}/api/employees/${id}/`, "DELETE", {}, "")
}

export const updateEmployeeApi = async (id, data, header) => {
    return await commonApi(`${base_url}/api/employees/${id}/`, "PUT", data, header)
}
