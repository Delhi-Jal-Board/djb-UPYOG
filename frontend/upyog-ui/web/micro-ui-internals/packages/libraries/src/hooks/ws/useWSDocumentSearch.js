import { useQuery, useQueryClient } from "@tanstack/react-query";

const useWSDocumentSearch = ({ application }, config = {}, Code, index) => {
  const client = useQueryClient();
  const tenantId = application?.tenantId || Digit.ULBService.getCurrentTenantId();
  const tenant = Digit.ULBService.getStateId();
  const propertyId = application?.propertyId;
  let newDocs = [];
  config?.value?.documents ? config?.value?.documents?.documents.filter((doc) => doc?.documentType === Code /* || doc?.documentType?.includes(Code.split(".")[1]) */).map((ob) => {
    newDocs.push(ob);
  }) : config?.value.filter((doc) => doc?.documentType === Code /* || doc?.documentType?.includes(Code.split(".")[1]) */).map((ob) => {
    newDocs.push(ob);
  });
  const filesArray = newDocs.map((value) => value?.fileStoreId);
  const { isLoading, error, data } = useQuery({ queryKey: [`ptDocuments-${propertyId}`, filesArray], queryFn: () => Digit.UploadServices.Filefetch(filesArray, tenant), enabled: filesArray?.length > 0 });
  return { isLoading, error, data: { pdfFiles: data?.data }, revalidate: () => client.invalidateQueries({ queryKey: [`ptDocuments-${propertyId}`, filesArray] }) };
};

export default useWSDocumentSearch;
