import { api } from './../config/request'

export const crawlSite = (data) => {
    return api.post('/crawl', data)
}

export const uploadFiles = (data) => {
    return api.post("/upload", data);
};